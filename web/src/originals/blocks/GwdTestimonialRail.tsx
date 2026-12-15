import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export interface GwdTestimonialRailProps {
  accentColor?: string;
  showVerificationTag?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const QUOTES = [
  {
    id: 'q1',
    author: 'Helena Martins',
    role: 'Principal Frontend Architect · Porto',
    quote:
      'Having live 375/768/1440 playground verification right next to MIT-cleared code cut our review cycle in half.',
  },
  {
    id: 'q2',
    author: 'Daniel Okafor',
    role: 'Design Systems Lead · London',
    quote:
      'The AI Context JSON and llms-full.txt output let our coding agents assemble accessible sections with zero hallucinated props.',
  },
  {
    id: 'q3',
    author: 'Sofia Lindqvist',
    role: 'Creative Technologist · Stockholm',
    quote:
      'GWD ASCII Stream and Neural Field maintain 60 FPS on mobile while gracefully collapsing under reduced motion.',
  },
];

export const GwdTestimonialRail: React.FC<GwdTestimonialRailProps> = ({
  accentColor = '#34d399',
  showVerificationTag = true,
  reducedMotion = false,
  className = '',
}) => {
  const [index, setIndex] = useState(0);
  const current = QUOTES[index];

  return (
    <section
      data-testid="gwd-testimonial-rail"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
          ENGINEERING FIELD NOTES
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => setIndex((i) => (i - 1 + QUOTES.length) % QUOTES.length)}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/80 hover:border-white/35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => setIndex((i) => (i + 1) % QUOTES.length)}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/80 hover:border-white/35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-[#111520] p-6">
        <Quote className="h-5 w-5" style={{ color: accentColor }} />
        <blockquote className="mt-3 font-serif text-xl sm:text-2xl leading-snug text-[#f4f1eb]">
          &ldquo;{current.quote}&rdquo;
        </blockquote>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
          <div>
            <div className="text-sm font-semibold">{current.author}</div>
            <div className="text-xs text-white/60">{current.role}</div>
          </div>
          {showVerificationTag && (
            <span
              className="rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
              style={{ color: accentColor }}
            >
              {index + 1} / {QUOTES.length} · VERIFIED DEPLOYMENT
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default GwdTestimonialRail;
