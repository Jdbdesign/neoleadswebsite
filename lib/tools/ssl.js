// Real SSL/TLS certificate check — no mocked results, and NOT a DNS lookup
// like the other four tools. This performs an actual TLS handshake against
// the target host on port 443 using Node's built-in `tls` module, retrieves
// the leaf certificate, and evaluates:
//   - whether the chain is trusted (socket.authorized / authorizationError)
//   - whether the hostname actually matches the certificate
//     (tls.checkServerIdentity — NOT covered by `authorized` when
//     rejectUnauthorized:false, since that only reflects chain trust)
//   - valid-from / valid-to dates, and days remaining until expiry
//
// Deliberately narrow scope (per content spec): this is a fast "is it safe
// to send campaign traffic here" check, not a full chain-of-trust auditor.
// No intermediate certificate validation beyond what Node's own trust store
// already does, no OCSP stapling checks, no cipher suite analysis.

import tls from 'tls';

const CONNECT_TIMEOUT_MS = 6000;
const EXPIRING_SOON_DAYS = 14;

// Distinct failure modes get distinct error codes so the caller (checkSsl)
// can tell "server never responded" apart from "server responded with a
// broken certificate" — these need different messaging.
class SslCheckError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function connectAndInspect(host, port = 443, timeoutMs = CONNECT_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, arg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(arg);
    };

    // rejectUnauthorized:false so a bad cert doesn't abort the connection
    // outright — we WANT to inspect an invalid/expired/self-signed cert's
    // details rather than just getting a generic connection error for it.
    // Chain trust is still evaluated via socket.authorized below.
    const socket = tls.connect({
      host,
      port,
      servername: host,
      rejectUnauthorized: false,
      timeout: timeoutMs,
    });

    const timer = setTimeout(() => {
      socket.destroy();
      finish(reject, new SslCheckError('TIMEOUT', 'The server did not respond in time.'));
    }, timeoutMs);

    socket.once('secureConnect', () => {
      const cert = socket.getPeerCertificate(false);
      const authorized = socket.authorized;
      const authorizationError = socket.authorizationError || null;
      socket.end();

      if (!cert || Object.keys(cert).length === 0) {
        finish(reject, new SslCheckError('NO_CERTIFICATE', 'The server did not present a certificate.'));
        return;
      }

      let hostnameError = null;
      try {
        const err = tls.checkServerIdentity(host, cert);
        hostnameError = err ? err.message : null;
      } catch {
        hostnameError = 'Could not verify hostname against certificate.';
      }

      finish(resolve, { cert, authorized, authorizationError, hostnameError });
    });

    socket.once('timeout', () => {
      socket.destroy();
      finish(reject, new SslCheckError('TIMEOUT', 'The server did not respond in time.'));
    });

    socket.once('error', (err) => {
      socket.destroy();
      // ENOTFOUND / EAI_AGAIN -> DNS can't resolve the host at all.
      // ECONNREFUSED -> host is up but nothing is listening on 443.
      // Both mean "no HTTPS here to check," distinct from a handshake that
      // completed but returned a broken certificate.
      if (err.code === 'ENOTFOUND' || err.code === 'EAI_AGAIN') {
        finish(reject, new SslCheckError('NO_HTTPS', "This domain doesn't resolve — check the spelling."));
      } else if (err.code === 'ECONNREFUSED') {
        finish(reject, new SslCheckError('NO_HTTPS', 'Nothing is listening for HTTPS connections on this domain (port 443).'));
      } else if (err.code === 'ETIMEDOUT') {
        finish(reject, new SslCheckError('TIMEOUT', 'The server did not respond in time.'));
      } else {
        // Covers cases like ECONNRESET, which can happen when a server
        // actively rejects the handshake (e.g. some expired/misconfigured
        // certs cause the TLS layer itself to abort before secureConnect).
        finish(reject, new SslCheckError('HANDSHAKE_FAILED', 'The TLS handshake failed unexpectedly.'));
      }
    });
  });
}

function daysUntil(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return Math.floor((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export async function checkSsl(domain) {
  let inspection;
  try {
    inspection = await connectAndInspect(domain);
  } catch (err) {
    if (err instanceof SslCheckError) {
      // "No HTTPS at all" (TIMEOUT / NO_HTTPS) is a genuinely different
      // failure mode from "handshake worked but the cert is broken" — the
      // fix is different (issue a first cert vs. renew/repair one) — but
      // per the content spec's framing, this stays a VARIANT of the same
      // red "invalid" state/color rather than a new 4th visual state.
      // `reason` carries the distinction through to the UI copy layer.
      return { domain, status: 'invalid', reason: err.code, reasonMessage: err.message };
    }
    return { domain, status: 'invalid', reason: 'UNKNOWN', reasonMessage: 'Could not complete the SSL check for that domain.' };
  }

  const { cert, authorized, authorizationError, hostnameError } = inspection;
  const validFrom = cert.valid_from || null;
  const validTo = cert.valid_to || null;
  const daysRemaining = validTo ? daysUntil(validTo) : null;

  const issuerCN = cert.issuer?.O || cert.issuer?.CN || 'Unknown issuer';
  const subjectCN = cert.subject?.CN || domain;

  // Trust + hostname + expiry, in order of "how broken is this."
  if (!authorized) {
    return {
      domain,
      status: 'invalid',
      reason: authorizationError || 'UNTRUSTED',
      reasonMessage: describeAuthorizationError(authorizationError),
      subject: subjectCN,
      issuer: issuerCN,
      validFrom,
      validTo,
      daysRemaining,
    };
  }

  if (hostnameError) {
    return {
      domain,
      status: 'invalid',
      reason: 'HOSTNAME_MISMATCH',
      reasonMessage: `This certificate was not issued for "${domain}" — it covers a different hostname.`,
      subject: subjectCN,
      issuer: issuerCN,
      validFrom,
      validTo,
      daysRemaining,
    };
  }

  if (daysRemaining !== null && daysRemaining < 0) {
    return {
      domain,
      status: 'invalid',
      reason: 'EXPIRED',
      reasonMessage: `Certificate expired ${Math.abs(daysRemaining)} day${Math.abs(daysRemaining) === 1 ? '' : 's'} ago.`,
      subject: subjectCN,
      issuer: issuerCN,
      validFrom,
      validTo,
      daysRemaining,
    };
  }

  const status = daysRemaining !== null && daysRemaining <= EXPIRING_SOON_DAYS ? 'expiring_soon' : 'valid';

  return {
    domain,
    status,
    subject: subjectCN,
    issuer: issuerCN,
    validFrom,
    validTo,
    daysRemaining,
  };
}

function describeAuthorizationError(code) {
  const known = {
    SELF_SIGNED_CERT_IN_CHAIN: 'This certificate is self-signed rather than issued by a trusted authority — browsers will show a security warning.',
    UNABLE_TO_VERIFY_LEAF_SIGNATURE: 'The certificate chain could not be verified against a trusted authority.',
    CERT_HAS_EXPIRED: 'This certificate has expired.',
    DEPTH_ZERO_SELF_SIGNED_CERT: 'This certificate is self-signed rather than issued by a trusted authority — browsers will show a security warning.',
  };
  return known[code] || `The certificate chain is not trusted (${code || 'unknown reason'}).`;
}
