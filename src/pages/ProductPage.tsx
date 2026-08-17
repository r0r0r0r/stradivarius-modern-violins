import React, { useState } from 'react';
import { usePizzicato } from '../hooks/usePizzicato';
import { Navbar } from '../components/Navbar';
import violinMono from '../assets/images/violin-mono.png';
import luthierImg from '../assets/images/luthier-carving.png';
import rosinImg from '../assets/images/rosin-dust.png';

// Inline Icons
const IconChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
);
const IconChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);
const IconTwitter = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);
const IconInstagram = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

export function ProductPage() {
  const { play } = usePizzicato();
  const [size, setSize] = useState('4/4');

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-[#222]">
      <Navbar />

      <main className="flex-1 flex flex-col md:flex-row pt-16 relative">
        {/* ── LEFT SIDEBAR (VERTICAL LABELS) ── */}
        <aside className="hidden lg:flex flex-col justify-center items-center w-16 border-r border-gray-100 py-12 gap-20">
          <span className="sidebar-label">manufacturing</span>
          <span className="sidebar-label">packaging</span>
          <span className="sidebar-label">team</span>
        </aside>

        {/* ── MAIN CONTENT AREA ── */}
        <div className="flex-1 flex flex-col md:flex-row relative">
          
          {/* ── PRODUCT IMAGE ── */}
          <div className="md:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-[#F7F7F7]">
            <div className="relative w-full max-w-lg aspect-[3/4]">
              <img 
                src={violinMono} 
                alt="Fiddlerman OB1 Violin" 
                className="w-full h-full object-contain img-mono"
              />
              
              {/* Carousel Arrows (Black Box) */}
              <div className="absolute bottom-0 left-0 flex bg-black text-white">
                <button onClick={play} className="p-4 hover:bg-gray-900 transition-colors border-r border-gray-800">
                  <IconChevronLeft />
                </button>
                <button onClick={play} className="p-4 hover:bg-gray-900 transition-colors">
                  <IconChevronRight />
                </button>
              </div>
            </div>
          </div>

          {/* ── PRODUCT INFO ── */}
          <div className="md:w-1/2 p-8 lg:p-20 flex flex-col">
            <nav className="mb-6">
              <span className="t-label" style={{ fontSize: 10 }}>Instruments / Violins</span>
            </nav>

            <h1 className="t-hero mb-8">Fiddlerman OB1</h1>

            <div className="max-w-md">
              <p className="t-body mb-6 text-[#666]">
                The Fiddlerman Orchestra Beginner-1 (or OB1) is one of our top recommendations for beginners on a budget. It is well crafted from aged tonewoods, finished with a beautiful dark brown varnish, set up here in our shop to perfection.
              </p>
              <p className="t-body mb-10 text-[#666]">
                Every Fiddlerman violin is set up and tested in our workshop to make sure it passes our rigorous 10-point inspection. Our incredibly talented team is here to help answer any questions you have, and make sure your instrument arrives safely.
              </p>

              {/* Action Bar */}
              <div className="flex items-center gap-px mb-16">
                <button 
                  onClick={play}
                  className="btn-primary flex-1 h-14"
                >
                  Add To Cart
                </button>
                <div className="relative group">
                  <button className="btn-outline h-14 w-32 flex justify-between items-center px-6">
                    <span>{size}</span>
                    <div className="rotate-90">
                      <IconChevronRight />
                    </div>
                  </button>
                  {/* Simple dropdown simulation */}
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-10 shadow-xl">
                    {['4/4', '3/4', '1/2'].map(s => (
                      <button 
                        key={s} 
                        onClick={() => { play(); setSize(s); }}
                        className="w-full text-left px-6 py-3 hover:bg-gray-50 text-xs uppercase tracking-wider"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-12 mb-20">
                <div>
                  <h4 className="font-semibold text-xs uppercase tracking-widest mb-3">Material</h4>
                  <p className="text-xs text-[#888] leading-relaxed">
                    European spruce soundpost from "Alpine Tone Wood"
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-xs uppercase tracking-widest mb-3">Finishing</h4>
                  <p className="text-xs text-[#888] leading-relaxed">
                    Spirit-based durable dark brown finish (no thick lacquer)
                  </p>
                </div>
              </div>

              {/* Related Content Grid */}
              <div className="grid grid-cols-2 gap-8 pt-10 border-t border-gray-100">
                <article className="group cursor-pointer">
                  <div className="aspect-video bg-gray-100 overflow-hidden mb-4">
                    <img src={luthierImg} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" alt="Music for Heart" />
                  </div>
                  <h5 className="font-serif text-sm mb-2">Music for Heart</h5>
                  <p className="text-[10px] text-gray-400 leading-normal line-clamp-2">
                    Pretium purus aliquam, amet suspendisse morbi felis justo.
                  </p>
                  <button className="mt-3 text-[9px] uppercase tracking-widest border-b border-gray-200 pb-0.5 hover:border-black transition-colors">Read Article</button>
                </article>

                <article className="group cursor-pointer">
                  <div className="aspect-video bg-gray-100 overflow-hidden mb-4">
                    <img src={rosinImg} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" alt="Designed with Love" />
                  </div>
                  <h5 className="font-serif text-sm mb-2">Designed with Love</h5>
                  <p className="text-[10px] text-gray-400 leading-normal line-clamp-2">
                    Morbi non libero donec lectus sodales diam.
                  </p>
                  <button className="mt-3 text-[9px] uppercase tracking-widest border-b border-gray-200 pb-0.5 hover:border-black transition-colors">Read Article</button>
                </article>
              </div>
            </div>
          </div>

          {/* ── RIGHT SOCIAL SIDEBAR ── */}
          <div className="hidden xl:flex flex-col justify-end items-center w-16 pb-12 gap-8 border-l border-gray-100">
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><IconTwitter /></a>
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><IconInstagram /></a>
          </div>
        </div>
      </main>

      {/* ── PAGE INDICATOR ── */}
      <div className="fixed bottom-12 left-24 hidden lg:block">
        <div className="flex items-center gap-4">
          <span className="text-[10px] tracking-widest font-medium">01</span>
          <div className="w-20 h-px bg-gray-200 relative">
            <div className="absolute top-0 left-0 w-1/3 h-full bg-black"></div>
          </div>
          <span className="text-[10px] tracking-widest text-gray-300">03</span>
        </div>
      </div>
    </div>
  );
}
