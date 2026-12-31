import violin1 from './assets/images/gallery-violin-1.webp';
import scrollImg from './assets/images/violin-scroll.webp';
import ribsImg from './assets/images/violin-ribs.webp';
import backplateImg from './assets/images/violin-backplate.webp';
import heroImg from './assets/images/hero-violin.webp';
import monoImg from './assets/images/violin-mono.webp';

export interface Instrument {
  id: number;
  name: string;
  origin: string;
  level: string;
  character: string;
  price: number;
  fullImg: string;
  detailImg: string;
  span: 'tall' | 'wide' | 'square';
  blurb: string;
}

export const INSTRUMENTS: Instrument[] = [
  { id: 1, name: '"Il Cannone" Replica', origin: 'Italian', level: 'Master', character: 'Dark & Sultry', price: 28000, fullImg: violin1, detailImg: scrollImg, span: 'tall',
    blurb: 'A broad-shouldered model after the Guarneri pattern, with a deep, weighty lower register that carries to the back of a hall.' },
  { id: 2, name: 'Messiah Tribute 1716', origin: 'Italian', level: 'Professional', character: 'Balanced', price: 14500, fullImg: violin1, detailImg: ribsImg, span: 'square',
    blurb: 'An even voice across all four strings, with a clear E and a warm G. A dependable partner for chamber and solo work.' },
  { id: 3, name: 'Lord Wilton Model', origin: 'French', level: 'Professional', character: 'Bright & Brilliant', price: 18000, fullImg: violin1, detailImg: backplateImg, span: 'square',
    blurb: 'Quick to respond and brilliant on top, suited to players who want their line to sit above an ensemble.' },
  { id: 4, name: 'Conservatory Arc Model', origin: 'German', level: 'Conservatory', character: 'Balanced', price: 6800, fullImg: heroImg, detailImg: scrollImg, span: 'wide',
    blurb: 'A sturdy, consistent instrument for serious study, with a comfortable neck for long practice days.' },
  { id: 5, name: 'Baroque Student Series I', origin: 'Contemporary', level: 'Student', character: 'Bright & Brilliant', price: 1900, fullImg: monoImg, detailImg: ribsImg, span: 'square',
    blurb: 'A forgiving first violin with a ringing tone, set up so a beginner can tune and play it from day one.' },
  { id: 6, name: 'Grand Cremonese Workshop', origin: 'Italian', level: 'Conservatory', character: 'Dark & Sultry', price: 9200, fullImg: backplateImg, detailImg: scrollImg, span: 'tall',
    blurb: 'Flamed maple back and a dark, rounded sound that rewards a slow, heavy bow.' },
];

export const formatPrice = (n: number) => `£${n.toLocaleString('en-GB')}`;
