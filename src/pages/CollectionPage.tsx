import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '../components/Navbar';
import { usePizzicato } from '../hooks/usePizzicato';
import violin1 from '../assets/images/gallery-violin-1.png';
import scrollImg from '../assets/images/violin-scroll.png';
import ribsImg from '../assets/images/violin-ribs.png';
import backplateImg from '../assets/images/violin-backplate.png';
import heroImg from '../assets/images/hero-violin.png';

/* ── Types ── */
interface Instrument {
  id: number;
  name: string;
  origin: string;
  level: string;
  character: string;
  price: string;
  fullImg: string;
  detailImg: string;
  span: 'tall' | 'wide' | 'square'; // grid layout hint
}

type FilterKey = 'level' | 'character' | 'origin';

interface Filters {
  level: string;
  character: string;
  origin: string;
  priceMax: number;
}

/* ── Mood shift map ── */
const MOOD_CLASSES: Record<string, string> = {
  'Dark & Sultry':      'mood-dark-sultry',
  'Bright & Brilliant': 'mood-bright',
  'Balanced':           'mood-balanced',
};

/* ── Data ── */
const INSTRUMENTS: Instrument[] = [
  { id: 1, name: '"Il Cannone" Replica',      origin: 'Italian',      level: 'Master',        character: 'Dark & Sultry',      price: '£28,000', fullImg: violin1,     detailImg: scrollImg,     span: 'tall' },
  { id: 2, name: 'Messiah Tribute 1716',       origin: 'Italian',      level: 'Professional',  character: 'Balanced',           price: '£14,500', fullImg: violin1,     detailImg: ribsImg,       span: 'square' },
  { id: 3, name: 'Lord Wilton Model',          origin: 'French',       level: 'Professional',  character: 'Bright & Brilliant', price: '£18,000', fullImg: violin1,     detailImg: backplateImg,  span: 'square' },
  { id: 4, name: 'Conservatory Arc Model',     origin: 'German',       level: 'Conservatory',  character: 'Balanced',           price: '£6,800',  fullImg: heroImg,     detailImg: scrollImg,     span: 'wide' },
  { id: 5, name: 'Baroque Student Series I',   origin: 'Contemporary', level: 'Student',       character: 'Bright & Brilliant', price: '£1,900',  fullImg: violin1,     detailImg: ribsImg,       span: 'square' },
  { id: 6, name: 'Grand Cremonese Workshop',   origin: 'Italian',      level: 'Conservatory',  character: 'Dark & Sultry',      price: '£9,200',  fullImg: backplateImg,detailImg: scrollImg,     span: 'tall' },
];

const LEVELS     = ['Student', 'Conservatory', 'Professional', 'Master'];
const CHARACTERS = ['Bright & Brilliant', 'Dark & Sultry', 'Balanced'];
const ORIGINS    = ['Italian', 'German', 'French', 'Contemporary'];
const PRICE_MAX  = 30000;

/* ── FilterChip ── */
function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  const { play } = usePizzicato();
  return (
    <button
      onClick={() => { play(); onClick(); }}
      className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-300 whitespace-nowrap ${
        active
          ? 'border-[var(--varnish-gold)] bg-[var(--varnish-gold)] text-[#0A0A0A] font-semibold'
          : 'border-white/10 text-[var(--ivory-dim)] hover:border-[var(--varnish-gold)]/50 hover:text-[var(--varnish-gold)]'
      }`}
    >
      {label}
    </button>
  );
}

/* ── Instrument Card ── */
function InstrumentCard({ item }: { item: Instrument }) {
  const [hovered, setHovered] = useState(false);
  const { play } = usePizzicato();

  const gridClass = {
    tall:   'row-span-2',
    wide:   'col-span-2',
    square: '',
  }[item.span];

  return (
    <article
      className={`group relative overflow-hidden bg-[#111] border border-white/5 cursor-pointer transition-all duration-500 hover:border-[var(--varnish-gold)]/25 ${gridClass}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ minHeight: item.span === 'tall' ? 640 : 320 }}
    >
      {/* Full-body image */}
      <img
        src={item.fullImg}
        alt={item.name}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* Macro detail image — fades in on hover */}
      <img
        src={item.detailImg}
        alt={`${item.name} detail`}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Always-on subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      {/* Level badge */}
      <div className="absolute top-5 left-5 t-small text-[10px] text-[var(--varnish-gold)] border border-[var(--varnish-gold)]/30 px-2.5 py-1">
        {item.level}
      </div>

      {/* Impact overlay — price + Inquire — slides up on hover */}
      <div
        className={`absolute inset-x-0 bottom-0 flex flex-col items-center justify-center py-10 px-6 text-center transition-all duration-500 ${
          hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <p className="t-small text-[var(--ivory-dim)] mb-1" style={{ fontSize: 11 }}>{item.origin}</p>
        <h3
          className="font-serif text-[var(--ivory)] mb-1 leading-tight"
          style={{ fontSize: 'clamp(18px, 2.5vw, 26px)' }}
        >
          {item.name}
        </h3>
        <p className="font-serif italic text-[var(--varnish-gold)] mb-6" style={{ fontSize: 'clamp(20px, 2.5vw, 28px)' }}>
          {item.price}
        </p>
        <button
          onClick={play}
          className="px-8 py-3 border border-[var(--varnish-gold)] text-[var(--varnish-gold)] text-xs uppercase tracking-widest hover:bg-[var(--varnish-gold)] hover:text-[#0A0A0A] transition-all duration-300 active:scale-95"
        >
          Inquire
        </button>
      </div>

      {/* Name always visible at bottom when not hovered */}
      <div
        className={`absolute bottom-6 left-6 transition-opacity duration-300 ${hovered ? 'opacity-0' : 'opacity-100'}`}
      >
        <p className="font-serif text-[var(--ivory)]" style={{ fontSize: 'clamp(16px, 2vw, 22px)' }}>{item.name}</p>
        <p className="t-small text-[var(--varnish-gold)]" style={{ fontSize: 11, marginTop: 4 }}>{item.origin} · {item.character}</p>
      </div>
    </article>
  );
}

/* ── Main Page ── */
export function CollectionPage() {
  const [filters, setFilters] = useState<Filters>({ level: '', character: '', origin: '', priceMax: PRICE_MAX });
  const { play } = usePizzicato();

  // Apply body mood class
  useEffect(() => {
    const cls = MOOD_CLASSES[filters.character] ?? 'mood-balanced';
    document.body.classList.remove(...Object.values(MOOD_CLASSES));
    document.body.classList.add(cls);
    return () => document.body.classList.remove(cls);
  }, [filters.character]);

  const toggle = useCallback((key: FilterKey, value: string) => {
    setFilters((f) => ({ ...f, [key]: f[key] === value ? '' : value }));
  }, []);

  const reset = () => {
    play();
    setFilters({ level: '', character: '', origin: '', priceMax: PRICE_MAX });
  };

  const filtered = INSTRUMENTS.filter((i) => {
    if (filters.level     && i.level     !== filters.level)     return false;
    if (filters.character && i.character !== filters.character) return false;
    if (filters.origin    && i.origin    !== filters.origin)    return false;
    if (parseInt(i.price.replace(/\D/g, '')) > filters.priceMax) return false;
    return true;
  });

  const hasFilters = filters.level || filters.character || filters.origin || filters.priceMax < PRICE_MAX;

  return (
    <div className="min-h-screen" style={{ background: 'var(--mood-bg)', transition: 'background 0.9s ease' }}>
      <Navbar />

      {/* Page Header */}
      <header className="pt-40 pb-16 px-8 max-w-7xl mx-auto border-b border-white/5">
        <p className="t-label mb-4">The Collection</p>
        <h1 className="t-display" style={{ fontSize: 'clamp(48px, 7vw, 96px)', fontStyle: 'italic', color: 'var(--ivory)', letterSpacing: '-0.03em', lineHeight: 1, fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
          Every Instrument,<br/>A Portrait.
        </h1>
      </header>

      {/* ── HORIZONTAL FILTER BAR ── */}
      <div className="sticky top-[61px] z-30 border-b border-white/8 backdrop-blur-md" style={{ background: 'rgba(10,10,10,0.85)' }}>
        <div className="max-w-7xl mx-auto px-8 py-4 flex flex-wrap items-center gap-x-10 gap-y-4">

          {/* Level */}
          <div className="flex items-center gap-3">
            <span className="t-small text-[var(--ivory-dim)] shrink-0" style={{ fontSize: 10 }}>Level</span>
            <div className="flex gap-2 flex-wrap">
              {LEVELS.map((v) => <FilterChip key={v} label={v} active={filters.level === v} onClick={() => toggle('level', v)} />)}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-6 bg-white/10" />

          {/* Character */}
          <div className="flex items-center gap-3">
            <span className="t-small text-[var(--ivory-dim)] shrink-0" style={{ fontSize: 10 }}>Character</span>
            <div className="flex gap-2 flex-wrap">
              {CHARACTERS.map((v) => <FilterChip key={v} label={v} active={filters.character === v} onClick={() => toggle('character', v)} />)}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-6 bg-white/10" />

          {/* Origin */}
          <div className="flex items-center gap-3">
            <span className="t-small text-[var(--ivory-dim)] shrink-0" style={{ fontSize: 10 }}>Origin</span>
            <div className="flex gap-2 flex-wrap">
              {ORIGINS.map((v) => <FilterChip key={v} label={v} active={filters.origin === v} onClick={() => toggle('origin', v)} />)}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-6 bg-white/10" />

          {/* Price Slider */}
          <div className="flex items-center gap-4">
            <span className="t-small text-[var(--ivory-dim)] shrink-0" style={{ fontSize: 10 }}>Up to</span>
            <span className="font-serif text-[var(--varnish-gold)]" style={{ fontSize: 14, minWidth: 64 }}>
              £{(filters.priceMax / 1000).toFixed(0)}k
            </span>
            <input
              type="range"
              min={1000}
              max={PRICE_MAX}
              step={500}
              value={filters.priceMax}
              onChange={(e) => setFilters((f) => ({ ...f, priceMax: Number(e.target.value) }))}
              className="w-28 accent-[var(--varnish-gold)] cursor-pointer"
              style={{ accentColor: 'var(--varnish-gold)' }}
            />
          </div>

          {/* Reset */}
          {hasFilters && (
            <button
              onClick={reset}
              className="ml-auto t-small text-[var(--ivory-dim)] hover:text-[var(--ivory)] transition-colors border-b border-white/20 pb-px"
              style={{ fontSize: 11 }}
            >
              Clear all
            </button>
          )}
        </div>

        {/* Mood indicator */}
        {filters.character && (
          <div className="max-w-7xl mx-auto px-8 pb-3">
            <span className="text-[10px] uppercase tracking-widest text-[var(--varnish-gold)]/60">
              Mood · {filters.character} — the interface adapts to match your selection
            </span>
          </div>
        )}
      </div>

      {/* ── ASYMMETRIC PRODUCT GRID ── */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <p className="font-serif italic text-[var(--ivory-dim)] text-2xl mb-4">No instruments match your concierge brief.</p>
            <button onClick={reset} className="t-small text-[var(--varnish-gold)] border-b border-[var(--varnish-gold)]/40 pb-px hover:border-[var(--varnish-gold)]">
              Reset filters
            </button>
          </div>
        ) : (
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: 'repeat(4, 1fr)',
              gridAutoRows: '320px',
            }}
          >
            {filtered.map((item) => (
              <InstrumentCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
