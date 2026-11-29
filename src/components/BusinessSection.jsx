import { BUSINESS_DATA } from '../data/businessData';

export default function BusinessSection() {
  return (
    <section id="business" className="section section--main">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="eyebrow">{BUSINESS_DATA.eyebrow}</span>
            <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
              {BUSINESS_DATA.title}
            </h2>
          </div>
          <p className="section-lead">{BUSINESS_DATA.lead}</p>
        </div>

        <div className="business-grid">
          {BUSINESS_DATA.areas.map((area) => (
            <article key={area.num} className="business-card">
              <div>
                <div className="business-card__header">
                  <span className="business-card__num">{area.num}</span>
                  <span className="business-card__en">{area.en}</span>
                </div>
                <h3 className="business-card__title">{area.title}</h3>
                <p className="business-card__desc">{area.description}</p>
              </div>

              <ul className="business-card__tags" aria-label={`${area.title} 세부 영역`}>
                {area.tags.map((tag) => (
                  <li key={tag} className="business-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

