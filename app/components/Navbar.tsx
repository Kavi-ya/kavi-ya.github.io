'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, Shield } from 'lucide-react';
import { navLinks } from '../data/portfolio';

function applyTheme(theme: string) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export default function Navbar() {
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [clock, setClock] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'dark';
    setTheme(saved);
    applyTheme(saved);

    const onTheme = () => setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    window.addEventListener('themeChange', onTheme);

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = () => setClock(new Date().toISOString().slice(11, 19) + ' UTC');
    tick();
    const timer = setInterval(tick, 1000);

    // highlight the section currently in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener('themeChange', onTheme);
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    applyTheme(next);
  };

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar-inner">
        <a href="#home" className="brand" aria-label="Kavindu, back to top">
          <Shield className="brand-icon" strokeWidth={2.2} />
          <span className="brand-text">
            kavindu<span className="brand-at">@</span>soc<span className="caret" aria-hidden="true">_</span>
          </span>
        </a>

        <nav className="tabs" aria-label="Sections">
          {navLinks.map((l, i) => (
            <a key={l.name} href={l.href} className={`tab ${active === l.href.slice(1) ? 'is-active' : ''}`}>
              <span className="tab-no">0{i + 1}</span>
              {l.name}
            </a>
          ))}
        </nav>

        <div className="topbar-right">
          <span className="sys-clock" suppressHydrationWarning>
            <span className="led-dot" aria-hidden="true" />
            {clock}
          </span>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <p className="mobile-menu-head">$ ls ./sections</p>
        {navLinks.map((l, i) => (
          <a key={l.name} href={l.href} onClick={() => setOpen(false)} className={active === l.href.slice(1) ? 'is-active' : ''}>
            <span className="tab-no">0{i + 1}</span> {l.name}
          </a>
        ))}
        <p className="mobile-menu-foot">
          <span className="led-dot" /> system online
        </p>
      </div>
    </header>
  );
}
