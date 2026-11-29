import { useState } from 'react';
import { ArrowUpRight, Calendar, MapPin, Users } from 'lucide-react';
import { PROGRAM_STATUSES, PROGRAMS_DATA } from '../data/programsData';

const STATUS_CLASS = {
  '모집 중': 'status-badge--open',
  '예정': 'status-badge--upcoming',
  '종료': 'status-badge--closed',
};

export default function ProgramsSection() {
  const [statusFilter, setStatusFilter] = useState('전체');

  const filteredPrograms =
    statusFilter === '전체'
      ? PROGRAMS_DATA.programs
      : PROGRAMS_DATA.programs.filter((prog) => prog.status === statusFilter);

  return (
    <section id="program" className="section section--main">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="eyebrow">{PROGRAMS_DATA.eyebrow}</span>
            <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
              {PROGRAMS_DATA.title}
            </h2>
          </div>
          <p className="section-lead">{PROGRAMS_DATA.lead}</p>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="프로그램 상태 필터">
            {PROGRAM_STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={statusFilter === status}
                className={`filter-tab ${statusFilter === status ? 'is-active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>

          <a
            href={PROGRAMS_DATA.smartstoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            스마트스토어 전체 보기
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="program-list">
          {filteredPrograms.map((prog) => {
            const isClosed = prog.status === '종료';
            const isOpen = prog.status === '모집 중';
            return (
              <article key={prog.id} className="program-row">
                <div className="program-meta">
                  <span className={`status-badge ${STATUS_CLASS[prog.status] || ''}`}>
                    {prog.status}
                  </span>
                  <span className="program-date">{prog.category}</span>
                  <span className="program-place">{prog.location}</span>
                </div>

                <div>
                  <h3 className="program-info__title">{prog.title}</h3>
                  <p className="program-info__desc">{prog.description}</p>
                  <div className="program-info__details">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} /> {prog.schedule}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Users size={14} /> {prog.target}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={14} /> {prog.location}
                    </span>
                  </div>
                </div>

                <div className="program-aside">
                  <div className="media-frame">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className={prog.cropTop ? 'is-cropped-top' : ''}
                      loading="lazy"
                    />
                  </div>
                  <a
                    href={prog.applyUrl || PROGRAMS_DATA.smartstoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${isOpen ? 'btn--coral' : isClosed ? 'btn--disabled' : 'btn--outline'}`}
                  >
                    {prog.ctaLabel}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

