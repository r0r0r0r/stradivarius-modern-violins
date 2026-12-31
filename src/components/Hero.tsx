import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { usePizzicato } from '../hooks/usePizzicato';
import heroLight from '../assets/images/hero-light.webp';

// Circular badge overlaid on hero (large version)
function HeroBadge() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
      <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* White filled circle background */}
        <circle cx="110" cy="110" r="105" fill="white" fillOpacity="0.92" />
        {/* Outer ring */}
        <circle cx="110" cy="110" r="103" stroke="#1B3829" strokeWidth="2" fill="none" />
        {/* Inner ring */}
        <circle cx="110" cy="110" r="90" stroke="#1B3829" strokeWidth="0.8" fill="none" />
        {/* Dashed ring between */}
        <circle cx="110" cy="110" r="96" stroke="#1B3829" strokeWidth="0.5" strokeDasharray="3 3" fill="none" />

        {/* Violin silhouette */}
        <path
          d="M110 48 C99 48 91 57 91 67 C91 77 97 83 97 91 C97 101 85 107 85 118 C85 131 93 137 93 147 C93 158 100 167 110 167 C120 167 127 158 127 147 C127 137 135 131 135 118 C135 107 123 101 123 91 C123 83 129 77 129 67 C129 57 121 48 110 48Z"
          fill="#1B3829"
          opacity="0.85"
        />
        {/* f-holes */}
        <path d="M103 115 C103 109 106 105 106 99" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M117 115 C117 109 114 105 114 99" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        {/* Scroll */}
        <circle cx="110" cy="44" r="7" stroke="#1B3829" strokeWidth="1.5" fill="none" />
        {/* Decorative floral dividers */}
        <text x="110" y="193" textAnchor="middle" fontSize="10" fill="#1B3829" fontFamily="serif">✦</text>
        <text x="110" y="36" textAnchor="middle" fontSize="10" fill="#1B3829" fontFamily="serif">✦</text>

        {/* Circular text — top */}
        <defs>
          <path id="topCircle"  d="M 17,110 A 93,93 0 0,1 203,110" />
          <path id="botCircle"  d="M 203,116 A 93,93 0 0,1 17,116" />
        </defs>
        <text fontSize="14.5" fontFamily="'Playfair Display', serif" fontWeight="700" fill="#1B3829" letterSpacing="5">
          <textPath href="#topCircle" startOffset="7%">STRADIVARIUS MODERN</textPath>
        </text>
        <text fontSize="11" fontFamily="'Inter', sans-serif" fontWeight="500" fill="#1B3829" letterSpacing="3.5">
          <textPath href="#botCircle" startOffset="8%">FINE ANTIQUE INSTRUMENTS</textPath>
        </text>
      </svg>
    </div>
  );
}

export function Hero() {
  const { play } = usePizzicato();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      className="relative w-full overflow-hidden flex flex-col"
      style={{ minHeight: '85vh' }}
    >
      {/* Full-width light background hero image */}
      <div className="relative flex-1" style={{ minHeight: '75vh' }}>
        <img
          src={heroLight}
          alt="Fine antique violin scroll and bow"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
          style={{ minHeight: '75vh', objectPosition: 'center top' }}
        />

        {/* Very subtle vignette so badge reads */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0) 30%, rgba(230,225,215,0.35) 100%)',
          }}
        />

        {/* ── CENTERED BADGE ── */}
        <div className="absolute inset-0 flex items-center justify-center">
          <HeroBadge />
        </div>
      </div>

      {/* ── BOTTOM CTA & SCROLL INDICATOR ── */}
      <div className="relative flex flex-col items-center py-10" style={{ background: '#F5F2EC' }}>
        <Link
          to="/about"
          onClick={play}
          className="inline-block px-10 py-3 border text-sm uppercase tracking-widest transition-all duration-300 hover:bg-[#1B3829] hover:text-[#F5F2EC] mb-8"
          style={{ borderColor: '#1B3829', color: '#1B3829', fontFamily: 'var(--font-sans)', letterSpacing: '0.2em' }}
        >
          About Us
        </Link>

        {/* Scroll chevron */}
        <ChevronDown size={28} style={{ color: '#1B3829', opacity: 0.5 }} className="animate-bounce" />
      </div>
    </section>
  );
}
