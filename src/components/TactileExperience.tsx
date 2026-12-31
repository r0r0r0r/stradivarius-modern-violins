import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import scrollImg from '../assets/images/violin-scroll.webp';
import ribsImg from '../assets/images/violin-ribs.webp';
import backplateImg from '../assets/images/violin-backplate.webp';

const viewerImages = [
  { id: 1, src: scrollImg,     label: 'The Scroll & Pegbox' },
  { id: 2, src: ribsImg,       label: 'The Ribs & C-Bout' },
  { id: 3, src: backplateImg,  label: 'Flamed Maple Back-plate' },
];

const specs = [
  { feature: 'Model',   spec: 'Stradivarius Pattern' },
  { feature: 'Wood',    spec: 'Aged Himalayan Spruce / Flamed Maple' },
  { feature: 'Varnish', spec: 'Hand-applied Oil Varnish' },
];

export function TactileExperience() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-24 px-8" style={{ background: '#F0EBE0' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="t-label mb-4">The Tactile Experience</p>
          <h3 className="t-subhead" style={{ color: '#1B3829', fontStyle: 'italic' }}>Feel the Details</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Viewer */}
          <div className="border" style={{ borderColor: '#C9A84C', background: '#FAF7F0' }}>
            <div className="relative overflow-hidden h-[460px] flex items-center justify-center">
              <img
                src={viewerImages[current].src}
                alt={viewerImages[current].label}
                className="w-full h-full object-cover transition-opacity duration-700"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,56,41,0.5), transparent)' }} />
              <div className="absolute bottom-6 left-6">
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#F5F2EC' }}>{viewerImages[current].label}</p>
                <p className="t-small mt-1" style={{ color: '#C9A84C', fontSize: 11 }}>Detail View 0{current + 1}</p>
              </div>
            </div>

            <div className="flex justify-between items-center px-4 py-4" style={{ borderTop: '1px solid #E0D9CC' }}>
              <button onClick={() => setCurrent((c) => (c - 1 + viewerImages.length) % viewerImages.length)} style={{ color: '#1B3829' }}>
                <ChevronLeft size={22} />
              </button>
              <div className="flex gap-3">
                {viewerImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: current === i ? 24 : 8,
                      background: current === i ? '#C9A84C' : '#C0B9AD',
                    }}
                  />
                ))}
              </div>
              <button onClick={() => setCurrent((c) => (c + 1) % viewerImages.length)} style={{ color: '#1B3829' }}>
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          {/* Specs */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: '#1B3829', marginBottom: 24, fontStyle: 'italic' }}>
              Technical Specifications
            </h4>
            <table className="w-full" style={{ borderCollapse: 'collapse', marginBottom: 32 }}>
              <thead>
                <tr style={{ background: '#1B3829' }}>
                  <th className="t-small text-left px-5 py-3" style={{ color: '#C9A84C', fontSize: 11 }}>Feature</th>
                  <th className="t-small text-left px-5 py-3" style={{ color: '#C9A84C', fontSize: 11 }}>Specification</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FAF7F0' : '#F0EBE0', borderBottom: '1px solid #E0D9CC' }}>
                    <td className="px-5 py-4 t-small" style={{ color: '#6B6B6B', fontSize: 12 }}>{row.feature}</td>
                    <td className="px-5 py-4" style={{ color: '#1B3829', fontSize: 15 }}>{row.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              className="text-xs uppercase tracking-widest border-b pb-1 transition-colors duration-300"
              style={{ color: '#1B3829', borderColor: '#C9A84C', letterSpacing: '0.2em' }}
            >
              Download Full Datasheet
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
