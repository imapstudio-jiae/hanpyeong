import { ABOUT_DATA } from '../data/aboutData';

export default function AboutSection() {
  const [mainPhoto, ...subPhotos] = ABOUT_DATA.venuePhotos;

  return (
    <section id="about" className="section section--sub">
      <div className="container">
        <div className="about-layout">
          <div className="about-sticky">
            <span className="eyebrow">{ABOUT_DATA.eyebrow}</span>
            <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
              {ABOUT_DATA.title}
            </h2>
            <p className="section-lead">{ABOUT_DATA.lead}</p>

            <blockquote className="about-quote">
              <p className="about-quote__text">{ABOUT_DATA.quote.text}</p>
              <footer className="about-quote__meta">{ABOUT_DATA.quote.meta}</footer>
            </blockquote>
          </div>

          <div className="about-content">
            {/* 한평책빵 현장 사진만 배치 (대표 인물 사진 제외) */}
            <div className="about-gallery" aria-label="한평책빵 현장 사진 기록">
              {mainPhoto && (
                <figure className="about-gallery__main">
                  <div className="media-frame">
                    <img
                      src={mainPhoto.src}
                      alt={mainPhoto.alt}
                      className={mainPhoto.cropTop ? 'is-cropped-top' : ''}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="media-caption-bar">
                    <span>{mainPhoto.caption}</span>
                    <span className="media-caption-bar__index">{mainPhoto.index}</span>
                  </figcaption>
                </figure>
              )}

              {subPhotos.map((photo) => (
                <figure key={photo.id} className="about-gallery__sub">
                  <div className="media-frame">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={photo.cropTop ? 'is-cropped-top' : ''}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="media-caption-bar">
                    <span>{photo.caption}</span>
                    <span className="media-caption-bar__index">{photo.index}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* 기획 철학 3대 원칙 */}
            <div className="philosophy-grid">
              {ABOUT_DATA.philosophy.map((item) => (
                <article key={item.code} className="philosophy-item">
                  <div className="philosophy-item__code">{item.code}</div>
                  <h3 className="philosophy-item__title">{item.title}</h3>
                  <p className="philosophy-item__desc">{item.description}</p>
                </article>
              ))}
            </div>

            {/* 2014~현재 연혁 */}
            <div>
              <h3 className="timeline-block__heading">CHRONOLOGY · 2014 — PRESENT</h3>
              <ol className="timeline-list">
                {ABOUT_DATA.timeline.map((row) => (
                  <li key={row.year} className="timeline-row">
                    <div className="timeline-row__year">{row.year}</div>
                    <div>
                      <h4 className="timeline-row__title">{row.title}</h4>
                      <p className="timeline-row__desc">{row.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

