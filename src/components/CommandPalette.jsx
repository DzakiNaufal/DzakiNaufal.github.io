import React, { useState, useEffect, useRef } from 'react';
import { content } from '../data/content';

export default function CommandPalette({ isOpen, onClose, theme, onToggleTheme, lang, onToggleLang }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const t = content[lang].cmd;

  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    setQuery('');
    setCopied(false);
    dialog.showModal();
    inputRef.current.focus();
    return () => dialog.close();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('dzakinaufal976@gmail.com');
      setCopied(true);
    } catch {
      onClose();
      window.location.hash = 'contact';
    }
  };

  const commands = [
    {
      id: 'copy-email',
      icon: '✉',
      title: copied ? t.emailCopied : t.copyEmail,
      subtitle: 'dzakinaufal976@gmail.com',
      action: handleCopyEmail,
    },
    {
      id: 'github',
      icon: '↗',
      title: t.github,
      subtitle: 'github.com/DzakiNaufal',
      action: () => {
        window.open('https://github.com/DzakiNaufal', '_blank');
        onClose();
      },
    },
    {
      id: 'toggle-lang',
      icon: '文',
      title: t.toggleLang,
      subtitle: lang === 'id' ? 'Aktif: Bahasa Indonesia' : 'Active: English',
      action: () => {
        onToggleLang();
        onClose();
      },
    },
    {
      id: 'toggle-theme',
      icon: theme === 'dark' ? '☼' : '☾',
      title: theme === 'dark' ? t.toggleThemeLight : t.toggleThemeDark,
      subtitle: t.themeSub,
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'goto-projects',
      icon: '↘',
      title: t.gotoProjects,
      subtitle: 'Hill Cipher, Python, Web',
      action: () => {
        document.getElementById('projects')?.scrollIntoView();
        onClose();
      },
    },
  ];

  const filtered = commands.filter((cmd) =>
    (cmd.title + ' ' + cmd.subtitle).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <dialog className="cmd-dialog" ref={dialogRef} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      aria-label={content[lang].nav.commands}>
      <div>
        <div className="cmd-search-bar">
          <span className="cmd-search-icon" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            onKeyDown={event => {
              if (event.key === 'Enter') filtered[0]?.action();
            }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="kbd" onClick={onClose}>ESC</button>
        </div>

        <ul className="cmd-list">
          {filtered.length === 0 ? (
            <li className="cmd-empty">{t.empty}</li>
          ) : (
            filtered.map((cmd) => (
              <li key={cmd.id}>
                <button
                  type="button"
                  className="cmd-item"
                  onClick={cmd.action}
                >
                  <span className="cmd-item-icon" aria-hidden="true">{cmd.icon}</span>
                  <div className="cmd-item-text">
                    <span className="cmd-item-title">{cmd.title}</span>
                    <span className="cmd-item-sub">{cmd.subtitle}</span>
                  </div>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </dialog>
  );
}
