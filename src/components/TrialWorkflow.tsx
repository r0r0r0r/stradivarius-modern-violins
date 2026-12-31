import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { usePizzicato } from '../hooks/usePizzicato';

const STEPS = [
  {
    num: 1,
    title: 'Select Your Instrument',
    desc: 'Choose from our curated collection. Every instrument ships fully set-up and tuned.',
  },
  {
    num: 2,
    title: '30-Day In-Home Trial',
    desc: 'Play it in your space, with your bow, under your conditions. No rush. No pressure.',
  },
  {
    num: 3,
    title: 'Keep It or Return It',
    desc: "If it isn't the one, we arrange free collection. A full refund, no questions asked.",
  },
];

export function TrialWorkflow() {
  const { play } = usePizzicato();
  const navigate = useNavigate();

  return (
    <section className="py-24 px-8" style={{ background: '#1B3829' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="t-label mb-4">In-Home Trial Programme</p>
        <h3
          className="t-subhead mb-6"
          style={{ color: '#F5F2EC', fontSize: 'clamp(32px, 4vw, 52px)', fontStyle: 'italic' }}
        >
          A High-Ticket Purchase<br />Made Low-Risk
        </h3>
        <p className="t-body mb-20 max-w-xl mx-auto" style={{ color: '#9AB5A4' }}>
          You cannot truly know an instrument until you've played it at home. Our trial programme was built on that principle.
        </p>

        <div className="relative flex flex-col sm:flex-row items-center sm:items-start justify-between gap-10 sm:gap-0">
          {/* Connector */}
          <div
            className="hidden sm:block absolute top-[22px] left-[calc(100%/6)] right-[calc(100%/6)] h-[1px]"
            style={{ background: 'linear-gradient(to right, #C9A84C, rgba(201,168,76,0.3), rgba(201,168,76,0.1))' }}
          />

          {STEPS.map((step, i) => (
            <div key={step.num} className="relative z-10 flex flex-col items-center flex-1 px-4 group">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center border-2 mb-6 transition-all duration-500"
                style={{
                  borderColor: '#C9A84C',
                  background: i === 0 ? '#C9A84C' : 'transparent',
                  color: i === 0 ? '#1B3829' : '#C9A84C',
                }}
              >
                {i === 0
                  ? <Check size={18} strokeWidth={2.5} />
                  : <span style={{ fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 600 }}>{step.num}</span>
                }
              </div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: '#F5F2EC', marginBottom: 8 }}>{step.title}</h4>
              <p className="t-body text-sm" style={{ color: '#9AB5A4' }}>{step.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => { play(); navigate('/collection'); }}
          className="mt-20 px-10 py-4 text-sm uppercase tracking-widest font-medium transition-all duration-300 active:scale-95"
          style={{
            background: '#C9A84C',
            color: '#1B3829',
            letterSpacing: '0.2em',
          }}
        >
          Begin Your Trial
        </button>
      </div>
    </section>
  );
}
