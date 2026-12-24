import React from 'react';
import InteractiveTerminal from './InteractiveTerminal';
import { content } from '../data/content';

export default function ProjectStudio({ project, lang, hidden }) {
  const t = content[lang].projectsHeader;
  return (
    <article className="featured" hidden={hidden}>
      <div className="featured-copy">
        <p className="featured-label"><span aria-hidden="true">☆</span> {t.featured}</p>
        <h3>{project.title[lang]}</h3>
        <p>{project.description[lang]}</p>
        <div className="tags">
          {project.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <a href={project.sourceUrl} target="_blank" rel="noreferrer">
          {t.btnSource} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <InteractiveTerminal lang={lang} />
    </article>
  );
}
