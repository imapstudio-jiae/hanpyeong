import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROGRAM_FILTERS, PROGRAMS_DATA } from '../data/programsData';

const STATUS_BADGE_CLASS = {
  진행중: 'status-badge--open',
  예정: 'status-badge--upcoming',
  종료: 'status-badge--closed',
};

export default function ProgramsSection({ programs }) {
  const [selectedFilter, setSelectedFilter] = useState('전체');
  const [detailItem, setDetailItem] = useState(null);
  const items = programs && programs.length > 0 ? programs : PROGRAMS_DATA.items;

  useEffect(() => {
    if (!detailItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDetailItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [detailItem]);

  const filteredItems = items.filter((item) => {
    if (selectedFilter === '전체') return true;
    if (selectedFilter === '진행중') return item.status === '진행중' || item.status === '예정';
    if (selectedFilter === '지난 프로그램') return item.status === '종료';
    return true;
  });

  return (
    <section id="programs" className="section section--white">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{PROGRAMS_DATA.title}</h2>
          <p className="section-desc">{PROGRAMS_DATA.description}</p>
        </div>

        <div className="program-filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="프로그램 상태 필터">
            {PROGRAM_FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selectedFilter === tab}
                className={`filter-tab ${selectedFilter === tab ? 'is-active' : ''}`}
                onClick={() => setSelectedFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="program-count">총 {filteredItems.length}건</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="program-empty">
            해당 조건에 등록된 프로그램이 없습니다.
          </div>
        ) : (
          <div className="programs-grid">
            {filteredItems.map((item) => (
              <article key={item.id} className="program-card">
                <div className={`media-box ${item.imageFit === 'contain' ? 'media-box--poster' : ''}`}>
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      className={item.imageFit === 'contain' ? 'img--contain' : ''}
                      loading="lazy"
                    />
                  ) : (
                    <div className="program-card__placeholder">한평책빵</div>
                  )}
                </div>

                <div className="program-card__body">
                  <div className="program-card__top">
                    <span className={`status-badge ${STATUS_BADGE_CLASS[item.status] || ''}`}>
                      {item.status}
                    </span>
                    <h3 className="program-card__title">{item.title}</h3>
                    <div className="program-card__meta">
                      <div className="program-card__meta-row">
                        <span className="program-card__meta-label">일시</span>
                        <span>{item.date || '일정 확인 중'}</span>
                      </div>
                      <div className="program-card__meta-row">
                        <span className="program-card__meta-label">안내</span>
                        <span>{item.placeAndHost || '추후 공지'}</span>
                      </div>
                    </div>
                  </div>

                  {item.description ? (
                    <button
                      type="button"
                      className="program-card__link program-card__link--btn"
                      onClick={() => setDetailItem(item)}
                    >
                      <span>상세 · 신청 안내 보기</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </button>
                  ) : item.linkUrl ? (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="program-card__link"
                    >
                      <span>{item.linkLabel || '자세히 보기'}</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span className="program-card__link program-card__link--muted">
                      세부 안내 준비 중
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {detailItem && (
        <div
          className="program-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailItem(null);
          }}
        >
          <div className="program-modal">
            <div className="program-modal__header">
              <span className={`status-badge ${STATUS_BADGE_CLASS[detailItem.status] || ''}`}>
                {detailItem.status}
              </span>
              <button
                type="button"
                className="program-modal__close"
                aria-label="상세 안내 닫기"
                onClick={() => setDetailItem(null)}
              >
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>

            <div className="program-modal__body">
              {detailItem.image && (
                <div
                  className={`program-modal__media ${
                    detailItem.imageFit === 'contain' ? 'program-modal__media--poster' : ''
                  }`}
                >
                  <img
                    src={detailItem.image}
                    alt={detailItem.imageAlt || detailItem.title}
                    className={detailItem.imageFit === 'contain' ? 'img--contain' : ''}
                  />
                </div>
              )}

              <h3 id="program-modal-title" className="program-modal__title">
                {detailItem.title}
              </h3>

              <div className="program-modal__meta">
                <div>
                  <strong>일시</strong>
                  <span>{detailItem.date || '일정 확인 중'}</span>
                </div>
                <div>
                  <strong>안내</strong>
                  <span>{detailItem.placeAndHost || '추후 공지'}</span>
                </div>
              </div>

              <div className="program-modal__desc">{detailItem.description}</div>

              {(detailItem.linkUrl || detailItem.secondaryLinkUrl) && (
                <div className="program-modal__actions">
                  {detailItem.linkUrl && (
                    <a
                      href={detailItem.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      {detailItem.linkLabel || '신청 · 상세 링크 열기'}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  {detailItem.secondaryLinkUrl && (
                    <a
                      href={detailItem.secondaryLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline"
                    >
                      {detailItem.secondaryLinkLabel || '스마트스토어 바로가기'}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
