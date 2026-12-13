import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROGRAM_FILTERS, PROGRAMS_DATA } from '../data/programsData';

const STATUS_BADGE_CLASS = {
  진행중: 'status-badge--open',
  예정: 'status-badge--upcoming',
  종료: 'status-badge--closed',
};

export default function ProgramsSection({ programs }) {
  const [selectedFilter, setSelectedFilter] = useState('전체');
  const items = programs && programs.length > 0 ? programs : PROGRAMS_DATA.items;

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
                <div className="media-box">
                  {item.image ? (
                    <img src={item.image} alt={item.imageAlt || item.title} loading="lazy" />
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

                  {item.linkUrl ? (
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
    </section>
  );
}
