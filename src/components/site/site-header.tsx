'use client';

import { useEffect, useState } from 'react';
import { navItems, profile } from '@/content/profile';

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth > 900 && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const scrollHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-bar">
          <button className="wordmark" onClick={scrollHome} aria-label="Back to top">
            <span>{profile.initials}</span>
            <strong>{profile.name}</strong>
          </button>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a className="nav-cta" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow />
            </a>
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={menuOpen ? 'mobile-nav-layer is-open' : 'mobile-nav-layer'} aria-hidden={!menuOpen}>
        <button
          className="mobile-nav-backdrop"
          type="button"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Close navigation"
        />
        <nav id="mobile-navigation" className="mobile-nav-drawer" aria-label="Mobile navigation">
          <p className="mobile-nav-label">Navigation</p>
          {navItems.map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
          <a
            className="mobile-nav-cta"
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            LinkedIn <Arrow />
          </a>
        </nav>
      </div>
    </>
  );
}
