import React, { useRef } from 'react';
import InteractiveTerminal from './InteractiveTerminal';
import { content } from '../data/content';

export default function ProjectStudio({ lang }) {
  const dialog = useRef(null);
  const t = content[lang].projectsHeader;
  return (
    <>
      <button className="launch" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        {t.tryTerminal} <span aria-hidden="true">↗</span>
      </button>
      <dialog
        ref={dialog}
        className="studio"
        aria-labelledby="terminal-title"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <div>
          <div className="studio-heading">
            <h3 id="terminal-title">Hill Cipher</h3>
            <button aria-label={t.close} onClick={() => dialog.current.close()}>×</button>
          </div>
          <InteractiveTerminal lang={lang} />
        </div>
      </dialog>
    </>
  );
}
