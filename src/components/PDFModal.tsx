import React, { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

interface Resource {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  thumb: string;
  pdfUrl: string;
}

interface PDFModalProps {
  resource: Resource | null;
  onClose: () => void;
}

export function PDFModal({ resource, onClose }: PDFModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = resource ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [resource]);

  if (!resource) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[90vh] bg-[#111] border border-white/10 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
          <div>
            <span className="text-[var(--varnish-gold)] text-xs uppercase tracking-widest">{resource.tag}</span>
            <h3 className="font-serif text-xl text-[var(--ivory)] mt-0.5">{resource.title}</h3>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={resource.pdfUrl}
              download
              className="flex items-center gap-2 px-5 py-2 border border-[var(--varnish-gold)]/40 text-[var(--varnish-gold)] text-xs uppercase tracking-widest hover:bg-[var(--varnish-gold)] hover:text-[var(--obsidian)] transition-all duration-300"
            >
              <Download size={14} />
              Download
            </a>
            <button
              onClick={onClose}
              className="text-[var(--ivory-dim)] hover:text-[var(--ivory)] transition-colors p-1"
              aria-label="Close"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 overflow-hidden bg-[#0A0A0A]">
          <iframe
            src={resource.pdfUrl}
            title={resource.title}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
