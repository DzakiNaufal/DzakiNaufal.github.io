import React, { useState } from 'react';
import { content } from '../data/content';
import ProjectStudio from './ProjectStudio';

function ProjectTitle({ project, lang }) {
  const title = project.title[lang];
  if (!project.sourceUrl) return <h3>{title}</h3>;

  return (
    <h3>
      <a href={project.sourceUrl} target="_blank" rel="noreferrer">
        {title} <span className="sr-only">GitHub</span>
        <span className="outbound" aria-hidden="true">↗</span>
      </a>
    </h3>
  );
}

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
      <div className={filter === 'all' ? 'project-list' : 'project-list filtered'}>
        {projects.map(project => (
          <article
            className={project.cover ? 'showcase' : 'project-row'}
            hidden={filter !== 'all' && project.type !== filter}
            key={project.id}
          >
            {project.cover && (
              <div className="cover">
                <img src={project.cover} width="1536" height="1024" alt="" loading="lazy" />
              </div>
            )}
            <ProjectTitle project={project} lang={lang} />
            <p className="tools">{project.tags.join(' / ')}</p>
            <p>{project.description[lang]}</p>
            {project.terminal && <ProjectStudio lang={lang} />}
          </article>
        ))}
      </div>
    </section>
  );
}
