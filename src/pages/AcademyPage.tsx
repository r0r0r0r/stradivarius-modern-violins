import React, { useState } from 'react';
import { Eye, Download } from 'lucide-react';
import { usePizzicato } from '../hooks/usePizzicato';
import { PDFDrawer } from '../components/PDFDrawer';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import careThumb from '../assets/images/care-guide.webp';
import sheetThumb from '../assets/images/sheet-music.webp';
import scalesThumb from '../assets/images/scales-guide.webp';

interface Resource {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  thumb: string;
  pdfUrl: string;
  difficulty?: string;
  keySignature?: string;
  pages?: number;
}

const RESOURCES: Resource[] = [
  {
    id: 1,
    title: 'The Violin Care Guide',
    subtitle: 'Daily care, humidity control, and when to visit a luthier.',
    tag: 'Care & Maintenance',
    thumb: careThumb,
    pdfUrl: '/guides/violin-care.html',
  },
  {
    id: 2,
    title: 'Essential Scales — Vol. I',
    subtitle: 'Two-octave major & minor scales across all positions.',
    tag: 'Sheet Music',
    thumb: sheetThumb,
    pdfUrl: '/guides/essential-scales.html',
    difficulty: 'Grade 4–6',
    keySignature: 'All Keys',
  },
  {
    id: 3,
    title: 'Posture & Left-Hand Form',
    subtitle: 'A visual guide to correct bow-hold and shifting technique.',
    tag: 'Technique',
    thumb: scalesThumb,
    pdfUrl: '/guides/posture-and-left-hand.html',
    difficulty: 'Beginner – Intermediate',
  },
  {
    id: 4,
    title: 'Rosin Selection Guide',
    subtitle: 'Dark vs light rosin — choosing for your climate and playing style.',
    tag: 'Accessories',
    thumb: careThumb,
    pdfUrl: '/guides/rosin-selection.html',
  },
  {
    id: 5,
    title: 'Baroque to Modern — A History',
    subtitle: 'How the violin evolved over four centuries.',
    tag: 'History',
    thumb: sheetThumb,
    pdfUrl: '/guides/violin-history.html',
  },
  {
    id: 6,
    title: 'String Comparison Chart',
    subtitle: 'Dominant, Evah Pirazzi, Vision Titanium — compared in depth.',
    tag: 'Accessories',
    thumb: scalesThumb,
    pdfUrl: '/guides/string-comparison.html',
  },
];

const ALL_TAGS = ['All', ...Array.from(new Set(RESOURCES.map((r) => r.tag)))];

export function AcademyPage() {
  const [activeTag, setActiveTag] = useState('All');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const { play } = usePizzicato();

  const filtered = activeTag === 'All' ? RESOURCES : RESOURCES.filter((r) => r.tag === activeTag);

  const handleOpen = (resource: Resource) => {
    play();
    setSelectedResource(resource);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--obsidian)' }}>
      <Navbar />

      {/* Header */}
      <header className="pt-40 pb-20 px-8 text-center border-b border-white/5">
        <p className="t-label mb-6">The Academy</p>
        <h1
          className="t-display"
          style={{
            fontSize: 'clamp(48px, 7vw, 96px)',
            fontStyle: 'italic',
            color: 'var(--ivory)',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            marginBottom: '1.5rem',
          }}
        >
          A Library of<br />Living Knowledge
        </h1>
        <p className="t-body max-w-xl mx-auto" style={{ fontSize: 16 }}>
          Free scales, practice notes, care guides, and technique resources — curated for the dedicated student and the seasoned professional.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-20">

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-3 mb-14">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => { play(); setActiveTag(tag); }}
              className={`px-5 py-2 text-xs uppercase tracking-widest border transition-all duration-300 ${
                activeTag === tag
                  ? 'border-[var(--varnish-gold)] bg-[var(--varnish-gold)] text-[#0A0A0A] font-semibold'
                  : 'border-white/10 text-[var(--ivory-dim)] hover:border-[var(--varnish-gold)]/50 hover:text-[var(--varnish-gold)]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((resource) => (
            <article
              key={resource.id}
              className="group bg-[#111] border border-white/5 hover:border-[var(--varnish-gold)]/25 transition-all duration-500 overflow-hidden flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative h-52 overflow-hidden bg-black">
                <img
                  src={resource.thumb}
                  alt={resource.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute top-4 left-4 t-small border border-[var(--varnish-gold)]/30 bg-black/60 px-3 py-1" style={{ fontSize: 10 }}>
                  {resource.tag}
                </span>
                {resource.pages && (
                  <span className="absolute top-4 right-4 t-small text-[var(--ivory-dim)] bg-black/60 px-2 py-1" style={{ fontSize: 10 }}>
                    {resource.pages}pp
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="text-[var(--ivory)] mb-2"
                  style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1.25 }}
                >
                  {resource.title}
                </h3>
                <p className="t-body flex-1" style={{ fontSize: 14 }}>{resource.subtitle}</p>

                {/* Meta pills */}
                {(resource.difficulty || resource.keySignature) && (
                  <div className="flex gap-2 mt-4 flex-wrap">
                    {resource.difficulty && (
                      <span className="t-small border border-white/10 px-2.5 py-1 text-[var(--ivory-dim)]" style={{ fontSize: 10 }}>
                        {resource.difficulty}
                      </span>
                    )}
                    {resource.keySignature && (
                      <span className="t-small border border-white/10 px-2.5 py-1 text-[var(--ivory-dim)]" style={{ fontSize: 10 }}>
                        {resource.keySignature}
                      </span>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4 mt-6 pt-5 border-t border-white/5">
                  <button
                    onClick={() => handleOpen(resource)}
                    className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--ivory)] hover:text-[var(--varnish-gold)] transition-colors"
                  >
                    <Eye size={13} />
                    Preview
                  </button>
                  <a
                    href={resource.pdfUrl}
                    download
                    onClick={play}
                    className="ml-auto flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--ivory-dim)] hover:text-[var(--varnish-gold)] transition-colors"
                  >
                    <Download size={13} />
                    Download
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />

      {/* PDF Side Drawer */}
      <PDFDrawer resource={selectedResource} onClose={() => setSelectedResource(null)} />
    </div>
  );
}
