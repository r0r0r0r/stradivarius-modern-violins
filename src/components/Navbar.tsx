import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePizzicato } from '../hooks/usePizzicato';

// Inline Icons
const IconSearch = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);
const IconBag = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);
const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
  </svg>
);
const IconMenu = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);
const IconX = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const NAV_LINKS = [
  { label: 'Violins',    to: '/collection' },
  { label: 'Bows',       to: '/bows' },
  { label: 'Packaging',  to: '/packaging' },
  { label: 'About Us',   to: '/about' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { play } = usePizzicato();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-sm' : ''
      }`}
      style={{
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: scrolled ? '1px solid #E5E5E5' : '1px solid transparent',
      }}
    >
      <div
        className="max-w-screen-xl mx-auto px-8 flex items-center justify-between"
        style={{ height: 64 }}
      >
        {/* ── LOGO ── */}
        <Link
          to="/"
          onClick={play}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 22,
            fontWeight: 700,
            color: 'var(--black)',
            letterSpacing: '-0.02em',
            textDecoration: 'none',
          }}
        >
          ditta
        </Link>

        {/* ── DESKTOP NAV ── */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={play}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 14,
                  fontWeight: isActive ? 500 : 300,
                  color: isActive ? 'var(--black)' : 'var(--dark-gray)',
                  textDecoration: 'none',
                  letterSpacing: '0.01em',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--black)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = isActive ? 'var(--black)' : 'var(--dark-gray)')}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ── ICONS ── */}
        <div className="flex items-center gap-5">
          <button onClick={play} aria-label="Search" style={{ color: 'var(--charcoal)', lineHeight: 1 }}>
            <IconSearch />
          </button>
          <button onClick={play} aria-label="Bag" style={{ color: 'var(--charcoal)', lineHeight: 1 }}>
            <IconBag />
          </button>
          <button onClick={play} aria-label="Account" className="hidden md:block" style={{ color: 'var(--charcoal)', lineHeight: 1 }}>
            <IconUser />
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => { play(); setMenuOpen((o) => !o); }}
            style={{ color: 'var(--charcoal)' }}
          >
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${menuOpen ? 'max-h-64' : 'max-h-0'}`}
        style={{ background: 'var(--white)', borderTop: '1px solid var(--border)' }}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={() => { play(); setMenuOpen(false); }}
            style={{
              display: 'block',
              padding: '14px 32px',
              fontSize: 13,
              fontWeight: 300,
              color: 'var(--charcoal)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--border)',
              letterSpacing: '0.05em',
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
