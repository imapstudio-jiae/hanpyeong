import { ABOUT_DATA } from '../data/aboutData';

export default function AboutSection({ settings }) {
  const title = settings?.about_title || ABOUT_DATA.title;
  const paragraphs = settings?.about_body
    ? settings.about_body
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : ABOUT_DATA.paragraphs;

  return (
    <section id="about" className="section section--ivory">
      <div className="container">
        <div className="about-grid">
          <div>
            <h2 className="section-title">{title}</h2>
          </div>

          <div className="about-body">
            <div className="about-paragraphs">
              {paragraphs.map((text, idx) => (
                <p key={idx} style={{ whiteSpace: 'pre-line' }}>
                  {text}
                </p>
              ))}
            </div>

            <ol className="history-list" aria-label="한평책빵 주요 연혁">
              {ABOUT_DATA.history.map((item) => (
                <li key={item.year} className="history-row">
                  <span className="history-row__year">{item.year}</span>
                  <span className="history-row__text">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
