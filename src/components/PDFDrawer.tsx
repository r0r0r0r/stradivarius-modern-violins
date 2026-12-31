import React, { useEffect } from 'react';
import { X, Download, BookOpen, Music, Shield } from 'lucide-react';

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

interface PDFDrawerProps {
  resource: Resource | null;
  onClose: () => void;
}

const TAG_ICONS: Record<string, React.ReactNode> = {
  'Care & Maintenance': <Shield size={14} />,
  'Sheet Music':        <Music size={14} />,
  'Technique':          <BookOpen size={14} />,
  'Accessories':        <BookOpen size={14} />,
  'History':            <BookOpen size={14} />,
};

export function PDFDrawer({ resource, onClose }: PDFDrawerProps) {
  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = resource ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [resource]);

  const isOpen = resource !== null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-[#0F0F0F] border-l border-white/8 flex flex-col shadow-2xl transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* ── BRANDED HEADER ── */}
        <div className="shrink-0 px-8 py-6 border-b border-white/8 bg-[#0A0A0A] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Obsidian & Gold brand mark */}
            <div className="w-6 h-6 border border-[var(--varnish-gold)] flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-[var(--varnish-gold)]" />
            </div>
            <span className="t-small text-[var(--varnish-gold)]" style={{ fontSize: 11 }}>
              Stradivarius Modern · Library
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-[var(--ivory-dim)] hover:text-[var(--ivory)] transition-colors"
            aria-label="Close drawer"
          >
            <X size={20} />
          </button>
        </div>

        {resource && (
          <>
            {/* ── THUMBNAIL PREVIEW ── */}
            <div className="relative h-56 shrink-0 overflow-hidden bg-black">
              <img
                src={resource.thumb}
                alt={resource.title}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-8 flex items-center gap-2 text-[var(--varnish-gold)]">
                {TAG_ICONS[resource.tag] ?? <BookOpen size={14} />}
                <span className="t-small" style={{ fontSize: 11 }}>{resource.tag}</span>
              </div>
            </div>

            {/* ── META CONTENT ── */}
            <div className="flex-1 overflow-y-auto px-8 py-8 no-scrollbar">
              <h2 className="t-subhead text-[var(--ivory)] mb-2" style={{ fontSize: 26 }}>{resource.title}</h2>
              <p className="t-body text-sm mb-8">{resource.subtitle}</p>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-px border border-white/8 mb-8">
                {resource.difficulty && (
                  <>
                    <div className="bg-[#141414] px-5 py-4">
                      <p className="t-small mb-1" style={{ fontSize: 10 }}>Technical Difficulty</p>
                      <p className="text-[var(--ivory)] text-sm font-medium">{resource.difficulty}</p>
                    </div>
                  </>
                )}
                {resource.keySignature && (
                  <div className="bg-[#141414] px-5 py-4">
                    <p className="t-small mb-1" style={{ fontSize: 10 }}>Key Signature</p>
                    <p className="text-[var(--ivory)] text-sm font-medium">{resource.keySignature}</p>
                  </div>
                )}
                {resource.pages && (
                  <div className="bg-[#141414] px-5 py-4">
                    <p className="t-small mb-1" style={{ fontSize: 10 }}>Pages</p>
                    <p className="text-[var(--ivory)] text-sm font-medium">{resource.pages}</p>
                  </div>
                )}
                <div className="bg-[#141414] px-5 py-4">
                  <p className="t-small mb-1" style={{ fontSize: 10 }}>Format</p>
                  <p className="text-[var(--ivory)] text-sm font-medium">Web guide · printable</p>
                </div>
              </div>

              {/* ── LIVE PREVIEW iframe ── */}
              <div className="border border-white/8 mb-8 overflow-hidden" style={{ height: 280 }}>
                <div className="px-4 py-2 border-b border-white/8 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--varnish-gold)]/60" />
                  <span className="t-small text-[var(--ivory-dim)]" style={{ fontSize: 10 }}>Preview</span>
                </div>
                <iframe
                  src={resource.pdfUrl}
                  title={`${resource.title} preview`}
                  className="w-full border-0"
                  style={{ height: 248, background: '#fff' }}
                />
              </div>
            </div>

            {/* ── FOOTER ACTIONS ── */}
            <div className="shrink-0 px-8 py-6 border-t border-white/8 flex items-center gap-4">
              <a
                href={resource.pdfUrl}
                download
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--varnish-gold)] text-[#0A0A0A] text-xs uppercase tracking-widest font-semibold hover:bg-[var(--varnish-gold-hover)] active:scale-[0.98] transition-all duration-300"
              >
                <Download size={14} />
                Download Free
              </a>
              <button
                onClick={onClose}
                className="px-6 py-3.5 border border-white/10 text-[var(--ivory-dim)] text-xs uppercase tracking-widest hover:border-white/30 hover:text-[var(--ivory)] transition-all duration-300"
              >
                Close
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
