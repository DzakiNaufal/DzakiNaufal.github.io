import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectStream from './components/ProjectStream';
import TechDock from './components/TechDock';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import { projects } from './data/projects';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return document.documentElement.dataset.theme || 'light';
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('dzakk-p2-lang');
      if (saved === 'id' || saved === 'en') return saved;
      const browser = (navigator.language || 'id').toLowerCase();
      return browser.startsWith('id') || browser.startsWith('in') ? 'id' : 'en';
    } catch (e) {
      return 'id';
    }
  });

  const [isCmdOpen, setIsCmdOpen] = useState(false);

  const applyTheme = useCallback((nextTheme) => {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('dzakk-p2-theme', nextTheme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', nextTheme === 'dark' ? '#191916' : '#faf8f1');
      }
    } catch (e) {}
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, applyTheme]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'id' ? 'en' : 'id';
      try {
        localStorage.setItem('dzakk-p2-lang', next);
        document.documentElement.lang = next;
      } catch (e) {}
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Global keyboard shortcut for Command Palette (K or Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (document.querySelector('dialog[open]') && !isCmdOpen) return;
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (e.altKey || e.repeat || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      setIsCmdOpen(prev => !prev);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCmdOpen]);

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
        onOpenCommandPalette={() => setIsCmdOpen(true)}
      />

      <main className="container" id="main">
        <HeroSection lang={lang} />
        <ProjectStream projects={projects} lang={lang} />
        <TechDock lang={lang} />
        <AboutSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
      />
    </div>
  );
}
