import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/projectsData';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === '전체'
      ? PROJECTS_DATA.projects
      : PROJECTS_DATA.projects.filter((project) => project.category === selectedCategory);

  const activeIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1;

  const handlePrev = () => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[prevIdx]);
  };

  const handleNext = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  return (
    <section id="project" className="section section--sub">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="eyebrow">{PROJECTS_DATA.eyebrow}</span>
            <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
              {PROJECTS_DATA.title}
            </h2>
          </div>
          <p className="section-lead">{PROJECTS_DATA.lead}</p>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="프로젝트 카테고리 필터">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="filter-count">
            ARCHIVE INDEX — {String(filteredProjects.length).padStart(2, '0')} ITEMS
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => {
            const isFeatured = selectedCategory === '전체' && idx === 0;
            return (
              <button
                key={project.id}
                type="button"
                className={`project-card ${isFeatured ? 'project-card--featured' : ''}`}
                onClick={() => setActiveProject(project)}
              >
                <div className="media-frame">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={project.cropTop ? 'is-cropped-top' : ''}
                    loading="lazy"
                  />
                </div>
                <div className="project-card__body">
                  <div>
                    <div className="project-card__meta">
                      <span className="project-card__cat">{project.category}</span>
                      <span className="project-card__year">{project.year}</span>
                    </div>
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__summary">{project.summary}</p>
                  </div>
                  <div className="project-card__footer">
                    <span>기획 배경 · 역할 · 결과 보기</span>
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}

