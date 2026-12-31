import { Link } from 'react-router-dom';
import React, { useEffect, useRef, useState } from 'react';
import luthierImg from '../assets/images/luthier-carving.webp';

export function FeaturedLuthier() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio > 0.35),
      { threshold: [0, 0.35, 1] }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-8 transition-colors duration-1000"
      style={{ background: visible ? '#F0EBE0' : '#F5F2EC' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative overflow-hidden group">
          <img
            src={luthierImg}
            alt="Master luthier carving a violin bridge"
            className="w-full h-[560px] object-cover transform transition-transform duration-1000 group-hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(27,56,41,0.15), transparent)' }}
          />
        </div>

        <div>
          <p className="t-label mb-4" style={{ color: '#C9A84C' }}>Featured Luthier</p>
          <h3 className="t-subhead mb-8" style={{ color: '#1B3829', fontStyle: 'italic' }}>
            The Shape of<br />Perfection
          </h3>
          <p className="t-body mb-6">
            Every bridge is a micro-architecture of sound. Carved by hand from aged Bosnian maple, it is the crucial link that translates the vibration of the strings into the acoustic soul of the instrument.
          </p>
          <p className="t-body mb-10">
            Our luthiers trained in Cremona bring decades of traditional craft to every instrument — work that cannot be replicated by machine or mass production.
          </p>
          <Link
            to="/about"
            className="text-xs uppercase tracking-widest border-b pb-1 transition-colors duration-300"
            style={{ color: '#1B3829', borderColor: '#C9A84C', letterSpacing: '0.2em' }}
          >
            Meet the Masters
          </Link>
        </div>
      </div>
    </section>
  );
}
