import Icon from '../Icon';

// Section 4 — educational content block with checkmark bullets. Reusable;
// each tool page passes its own header, body copy, and bullet list
// ({ title, desc }).
export default function ToolEducation({ header, body, bullets }) {
  return (
    <section className="section tool-education">
      <div className="container">
        <div className="tool-education-layout">
          <div className="tool-education-copy" data-reveal-stagger="100">
            <h2 data-reveal>{header}</h2>
            <p data-reveal>{body}</p>
          </div>
          <ul className="tool-education-list" data-reveal-stagger="100">
            {bullets.map((b) => (
              <li key={b.title} data-reveal>
                <span className="tool-education-check"><Icon name="check" /></span>
                <div>
                  <strong>{b.title}:</strong> {b.desc}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
