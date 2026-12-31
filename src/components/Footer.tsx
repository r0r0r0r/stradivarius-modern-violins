import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="px-8 py-12 text-center" style={{ background: '#111', color: '#B8B2A5' }}>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: '#F5F2EC' }}>Stradivarius Modern</p>
      <nav className="flex flex-wrap justify-center gap-6 my-5 text-xs uppercase tracking-widest">
        <Link to="/collection">Violins</Link>
        <Link to="/academy">Academy</Link>
        <Link to="/about">About</Link>
        <Link to="/inquire">Inquire</Link>
      </nav>
      <p className="text-xs">A concept website. Instruments, prices and services are illustrative, and nothing is for sale.</p>
    </footer>
  );
}
