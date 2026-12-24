import React, { useState } from 'react';
import { content } from '../data/content';
import ProjectStudio from './ProjectStudio';

const symbols = {
  clinical: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  weather: 'M7 20a5 5 0 1 1 1-10 6 6 0 0 1 11 3 3.5 3.5 0 0 1-1 7Z M4 4l1 1M10 2v2M2 10h2M6 10a4 4 0 0 1 7-3',
  forecast: 'M3 3v18h18M6 15l5-6 4 3 6-8M16 4h5v5',
  currency: 'M3 7h18l-5-5M21 17H3l5 5',
};

export default function ProjectStream({ projects, lang }) {
  const [filter, setFilter] = useState('all');
  const t = content[lang].projectsHeader;
  const filters = { all: t.filterAll, python: t.filterPython, web: t.filterWeb };

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2>{t.title}</h2>
        <div className="filters" role="group" aria-label={t.filterLabel}>
          {Object.entries(filters).map(([type, label]) => (
            <button key={type} aria-pressed={filter === type} onClick={() => setFilter(type)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="project-list">
        {projects.map(project => {
          const hidden = filter !== 'all' && project.type !== filter;
          if (project.featured) {
            return <ProjectStudio key={project.id} project={project} lang={lang} hidden={hidden} />;
          }
          return (
            <article className="project-row" hidden={hidden} key={project.id}>
              <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                <div className="card-icons" aria-hidden="true">
                  <svg className={project.icon} width="28" height="28" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
                    <path d={symbols[project.icon]} />
                  </svg>
                  <span>↗</span>
                </div>
                <h3>{project.title[lang]}</h3>
                <p>{project.description[lang]}</p>
                <div className="tags">
                  {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <span className="sr-only">GitHub</span>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
