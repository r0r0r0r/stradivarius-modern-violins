import { useCallback } from 'react';

// A short 440Hz sine-wave pizzicato tone generated via Web Audio API
// No external audio files required
export function usePizzicato() {
  const play = useCallback(() => {
    const stored = localStorage.getItem('pizzicato');
    if (stored === 'off') return;

    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(659, ctx.currentTime); // E5 – pizzicato pluck
      gainNode.gain.setValueAtTime(0.18, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45); // quick decay

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.45);
    } catch {
      // Silently fail if AudioContext is unavailable
    }
  }, []);

  return { play };
}
