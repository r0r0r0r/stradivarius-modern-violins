import { Link } from 'react-router-dom';
import React from 'react';
import rosinImg from '../assets/images/rosin-dust.webp';

export function Craftsmanship() {
  return (
    <section className="py-24 px-8" style={{ background: '#FAF7F0' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        <div>
          <p className="t-label mb-4">The Craftsmanship</p>
          <h3 className="t-subhead mb-8" style={{ color: '#1B3829', fontStyle: 'italic' }}>
            A Century of<br />Sonic Heritage
          </h3>
          <p className="t-body mb-6">
            We source our tonewoods from the high-altitude forests of the Italian Alps. Each piece of spruce and maple is aged naturally for over two decades, ensuring an unparalleled resonance.
          </p>
          <p className="t-body mb-10">
            Our varnishing technique pays homage to the Cremonese masters, creating a deep, luminous finish that not only protects but enhances the acoustic properties of every instrument.
          </p>
          <Link
            to="/workshop"
            className="text-xs uppercase tracking-widest border-b pb-1 transition-colors duration-300"
            style={{ color: '#1B3829', borderColor: '#C9A84C', letterSpacing: '0.2em' }}
          >
            Discover the Workshop
          </Link>
        </div>

        <div className="relative group">
          <div
            className="absolute translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"
            style={{ inset: 0, background: '#1B3829', opacity: 0.12 }}
          />
          <img
            src={rosinImg}
            alt="Violin strings with rosin dust"
            className="relative z-10 w-full h-[560px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
