import React, { useState, useEffect } from 'react';
import { Music2 } from 'lucide-react';

export function PizzicatoToggle() {
  const [enabled, setEnabled] = useState(() => {
    return localStorage.getItem('pizzicato') !== 'off';
  });

  useEffect(() => {
    localStorage.setItem('pizzicato', enabled ? 'on' : 'off');
  }, [enabled]);

  return (
    <button
      onClick={() => setEnabled((e) => !e)}
      title={enabled ? 'Pizzicato sounds: ON' : 'Pizzicato sounds: OFF'}
      className={`flex items-center gap-2 text-xs uppercase tracking-widest transition-colors duration-300 ${
        enabled ? 'text-[var(--varnish-gold)]' : 'text-white/25'
      }`}
    >
      <Music2 size={14} />
      <span className="hidden md:inline">Sound {enabled ? 'On' : 'Off'}</span>
    </button>
  );
}
