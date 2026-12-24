import React from 'react';
import { content } from '../data/content';

export default function Footer({ lang }) {
  const t = content[lang].footer;
  return (
    <footer className="container" id="contact">
      <h2>{t.title}</h2>
      <a className="email" href="mailto:dzakinaufal976@gmail.com">
        dzakinaufal976@gmail.com <span aria-hidden="true">↗</span>
      </a>
      <div className="footer-links">
        <a href="https://github.com/DzakiNaufal" target="_blank" rel="noreferrer">GitHub ↗</a>
        <span>© Dzaki Naufal</span>
        <a href="#top">{t.backToTop}</a>
      </div>
    </footer>
  );
}
