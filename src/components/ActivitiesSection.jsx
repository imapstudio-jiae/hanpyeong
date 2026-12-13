import { ACTIVITIES_DATA } from '../data/activitiesData';

export default function ActivitiesSection() {
  return (
    <section id="activities" className="section section--white">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{ACTIVITIES_DATA.title}</h2>
          <p className="section-desc">{ACTIVITIES_DATA.description}</p>
        </div>

        <div className="activities-grid">
          {ACTIVITIES_DATA.items.map((item) => (
            <article key={item.id} className="activity-card">
              <div className="media-box">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <h3 className="activity-card__title">{item.title}</h3>
              <p className="activity-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

