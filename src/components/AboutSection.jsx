import React from 'react';
import { content } from '../data/content';

export default function AboutSection({ lang }) {
  const t = content[lang].about;
  return (
    <section className="about" id="about">
      <h2>{t.title}</h2>
      <p>{t.bio}</p>
    </section>
  );
}
