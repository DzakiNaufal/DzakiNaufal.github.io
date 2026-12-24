import React from 'react';
import { skillCategories } from '../data/projects';
import TechIcon from './TechIcons';
import { content } from '../data/content';

export default function TechDock({ lang }) {
  return (
    <section className="skills" id="skills">
      <h2>{content[lang].skills.title}</h2>
      <div className="skill-grid">
        {skillCategories.map(category => (
          <div key={category.title.en}>
            <h3>{category.title[lang]}</h3>
            <ul>
              {category.items.map(name => (
                <li key={name}><TechIcon name={name} />{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
