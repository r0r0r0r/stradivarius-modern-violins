import React, { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { usePizzicato } from '../hooks/usePizzicato';
import violin1 from '../assets/images/gallery-violin-1.webp';

const galleryItems = [
  { id: 1, name: 'The "Il Cannone" Replica',        year: '1743', img: violin1 },
  { id: 2, name: 'Stradivarius "Messiah" Tribute',  year: '1716', img: violin1 },
  { id: 3, name: 'Guarneri "Lord Wilton" Model',    year: '1742', img: violin1 },
];

function GalleryCard({ item, playingId, onPlay }: { item: typeof galleryItems[0]; playingId: number | null; onPlay: (id: number) => void }) {
  const isPlaying = playingId === item.id;

  return (
    <div
      className="group relative shrink-0 w-[85vw] sm:w-[60vw] md:w-auto cursor-pointer overflow-hidden flex flex-col border snap-center transition-all duration-500"
      style={{
        background: '#FAF7F0',
        borderColor: '#E0D9CC',
      }}
    >
      <div className="relative h-[360px] overflow-hidden flex items-center justify-center" style={{ background: '#F0EBE0' }}>
        <img
          src={item.img}
          alt={item.name}
          className="h-full object-contain transition-transform duration-700 group-hover:scale-105"
          style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.2))' }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(27,56,41,0.3)' }}
        >
          <button
            onClick={() => onPlay(item.id)}
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300"
            style={{
              borderColor: '#C9A84C',
              color: '#C9A84C',
              background: isPlaying ? '#C9A84C' : 'rgba(255,255,255,0.9)',
            }}
          >
            {isPlaying
              ? <Square fill="#1B3829" size={18} style={{ color: '#1B3829' }} />
              : <Play fill="none" size={22} style={{ color: '#1B3829' }} />
            }
          </button>
        </div>
      </div>

      <div className="p-6 text-center" style={{ borderTop: '1px solid #E0D9CC' }}>
        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: '#1B3829', marginBottom: 4 }}>{item.name}</h4>
        <p className="t-small" style={{ color: '#C9A84C', fontSize: 11 }}>Circa {item.year}</p>

        {/* Waveform */}
        <div
          className="mt-4 h-6 flex items-end justify-center gap-[3px] overflow-hidden transition-all duration-500"
          style={{ opacity: isPlaying ? 1 : 0 }}
        >
          {[...Array(14)].map((_, i) => (
            <div
              key={i}
              className="w-[3px] rounded-full animate-bounce"
              style={{
                height: `${14 + Math.sin(i * 1.1) * 8}px`,
                background: '#C9A84C',
                animationDuration: `${0.5 + i * 0.06}s`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SoundGallery() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const { play: pizzicato } = usePizzicato();
  const audio = useRef<AudioContext | null>(null);
  const stop = () => { audio.current?.close(); audio.current = null; };
  useEffect(() => stop, []);

  const handlePlay = (id: number) => {
    stop();
    if (playingId === id) { setPlayingId(null); return; }
    pizzicato();
    setPlayingId(id);

    const ctx = new AudioContext();
    audio.current = ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = [1400, 2600, 3800][id - 1];
    filter.connect(ctx.destination);
    [196, 293.66, 440, 659.25, 440].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const vibrato = ctx.createOscillator();
      const depth = ctx.createGain();
      const t = ctx.currentTime + i * 0.6;
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      vibrato.frequency.value = 5.5;
      depth.gain.value = freq * 0.006;
      vibrato.connect(depth).connect(osc.frequency);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      osc.connect(gain).connect(filter);
      osc.start(t); osc.stop(t + 0.75);
      vibrato.start(t); vibrato.stop(t + 0.75);
      if (i === 4) osc.onended = () => setPlayingId(null);
    });
  };

  return (
    <section className="py-24" style={{ background: '#F5F2EC', borderTop: '1px solid #E0D9CC' }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <p className="t-label mb-4">Interactive Gallery</p>
          <h3 className="t-subhead" style={{ color: '#1B3829', fontStyle: 'italic' }}>Hear the Difference</h3>
          <p className="t-body text-sm mt-2">Illustrative synthesized tones, not recordings.</p>
          <p className="t-body text-sm mt-2 md:hidden" style={{ color: '#9B8B6A' }}>Swipe to explore</p>
        </div>

        <div
          className="flex md:grid gap-6 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:snap-none scroll-smooth pb-4 md:pb-0 -mx-8 px-8 md:mx-0 md:px-0 no-scrollbar"
          style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
        >
          {galleryItems.map((item) => (
            <GalleryCard key={item.id} item={item} playingId={playingId} onPlay={handlePlay} />
          ))}
        </div>
      </div>
    </section>
  );
}
