import { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    setGalleryIdx(0);
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const gallery = project.gallery && project.gallery.length > 0
    ? project.gallery
    : [{ src: project.image, cropTop: project.cropTop, alt: project.title }];

  const currentImg = gallery[galleryIdx] || gallery[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div className="modal-header__meta">
            <span className="modal-header__cat">{project.category}</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="상세 창 닫기"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-hero-grid">
            <div className="modal-main-media">
              <div className="media-frame">
                <img
                  src={currentImg.src}
                  alt={currentImg.alt || project.title}
                  className={currentImg.cropTop ? 'is-cropped-top' : ''}
                />
              </div>

              {gallery.length > 1 && (
                <div className="modal-thumbs" aria-label="프로젝트 현장 사진 목록">
                  {gallery.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      aria-label={`${idx + 1}번째 현장 사진 보기`}
                      className={`modal-thumb-btn ${idx === galleryIdx ? 'is-active' : ''}`}
                      onClick={() => setGalleryIdx(idx)}
                    >
                      <img
                        src={item.src}
                        alt={item.alt || project.title}
                        className={item.cropTop ? 'is-cropped-top' : ''}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 id="project-modal-title" className="modal-title">
                {project.title}
              </h3>
              <p className="modal-subtitle">{project.summary}</p>

              <dl className="modal-facts">
                <div className="modal-fact-row">
                  <dt className="modal-fact-row__label">카테고리</dt>
                  <dd>{project.category}</dd>
                </div>
                <div className="modal-fact-row">
                  <dt className="modal-fact-row__label">진행 연도</dt>
                  <dd>{project.year}</dd>
                </div>
                <div className="modal-fact-row">
                  <dt className="modal-fact-row__label">기획·협업</dt>
                  <dd>{project.client}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="modal-narrative">
            <section className="modal-narrative__col">
              <h4 className="modal-narrative__heading">
                <span>01</span> 기획 배경
              </h4>
              <p className="modal-narrative__text">{project.background}</p>
            </section>
            <section className="modal-narrative__col">
              <h4 className="modal-narrative__heading">
                <span>02</span> 한평책빵의 역할
              </h4>
              <p className="modal-narrative__text">{project.role}</p>
            </section>
            <section className="modal-narrative__col">
              <h4 className="modal-narrative__heading">
                <span>03</span> 성과 및 결과
              </h4>
              <p className="modal-narrative__text">{project.result}</p>
            </section>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-nav-group">
            <button type="button" className="modal-nav-btn" onClick={onPrev}>
              <ArrowLeft size={15} />
              이전 프로젝트
            </button>
            <button type="button" className="modal-nav-btn" onClick={onNext}>
              다음 프로젝트
              <ArrowRight size={15} />
            </button>
          </div>

          <a
            href="#contact"
            className="btn btn--primary"
            onClick={onClose}
          >
            유사 프로젝트 협업 문의
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

