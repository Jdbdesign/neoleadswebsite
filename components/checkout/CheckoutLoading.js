// Shared Suspense/loading fallback for the checkout client screens. The client
// components read useSearchParams(), which Next requires be wrapped in Suspense.
export default function CheckoutLoading({ label = 'Loading your order…' }) {
  return (
    <div className="co-loading">
      <span className="co-spinner" aria-hidden="true" />
      {label}
    </div>
  );
}
