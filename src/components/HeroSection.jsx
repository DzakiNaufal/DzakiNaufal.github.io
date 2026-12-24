import React, { useState } from 'react';
import { content } from '../data/content';

export default function HeroSection({ lang }) {
  const [copied, setCopied] = useState(false);
  const t = content[lang].hero;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('dzakinaufal976@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.hash = 'contact';
    }
  }

  return (
    <section className="hero" id="top">
      <h1>Dzaki <em>Naufal<span aria-hidden="true">.</span></em></h1>
      <div className="hero-copy">
        <p className="bio">{t.bio}</p>
        <div className="hero-actions">
          <a className="primary" href="#projects">{t.ctaProjects} <span aria-hidden="true">↓</span></a>
          <a href="https://github.com/DzakiNaufal" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <button onClick={copyEmail} aria-live="polite">
            {copied ? t.emailCopied : t.ctaEmail}
          </button>
        </div>
      </div>
    </section>
  );
}
