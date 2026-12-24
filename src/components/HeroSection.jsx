import React, { useEffect, useState } from 'react';
import { content } from '../data/content';
import Contour from './Contour';

const jakartaTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit',
});

function LocalTime() {
  const [time, setTime] = useState(() => jakartaTime.format());
  useEffect(() => {
    const interval = setInterval(() => setTime(jakartaTime.format()), 10000);
    return () => clearInterval(interval);
  }, []);
  return <span className="local-time">Jakarta · {time} WIB</span>;
}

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
      <Contour />
      <div className="hero-copy">
        <p className="availability">{t.status}</p>
        <h1>{t.name}<span aria-hidden="true">.</span></h1>
        <p className="bio">{t.bio}</p>
      </div>
      <div className="hero-actions">
        <a className="button primary" href="#projects">{t.ctaProjects} <span aria-hidden="true">↓</span></a>
        <button className="button" onClick={copyEmail} aria-live="polite">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          {copied ? t.emailCopied : t.ctaEmail}
        </button>
        <a className="github-link" href="https://github.com/DzakiNaufal" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <LocalTime />
      </div>
    </section>
  );
}
