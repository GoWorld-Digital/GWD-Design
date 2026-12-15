import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Layers } from 'lucide-react';

export interface GwdHeroLabProps {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdHeroLab: React.FC<GwdHeroLabProps> = ({
  eyebrow = 'GWD DESIGN SYSTEM // V0.4',
  headline = 'Precision dark-first interfaces built for agentic shipping.',
  subheadline = 'Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents.',
  ctaLabel = 'Explore Originals',
  accentColor = '#93c5fd',
  reducedMotion = false,
  className = '',
}) => {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText('npx @gwd-design/cli init');
      }
    } catch {
      // ignore clipboard errors in headless tests
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <section
      data-testid="gwd-hero-lab"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-10 text-[#f4f1eb] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: accentColor }}
      />
      <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
            <Layers className="h-3.5 w-3.5" style={{ color: accentColor }} />
            {eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[#f4f1eb]">
            {headline}
          </h2>
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-white/70">
            {subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              style={{ backgroundColor: accentColor, color: '#090a0d' }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-white/85 transition hover:border-white/35"
            >
              {copiedCmd ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCmd ? 'Copied CLI command' : '$ npx @gwd-design/cli init'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#10141e] p-5 space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] text-white/55">
            <span>RUNTIME STATUS</span>
            <span className="text-emerald-400">MIT CLEARED</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono text-xl font-semibold" style={{ color: accentColor }}>60 FPS</div>
              <div className="text-xs text-white/60">Canvas telemetry</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono text-xl font-semibold text-emerald-400">AA</div>
              <div className="text-xs text-white/60">WCAG 2.2 contrast</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 p-3 col-span-2">
              <div className="font-mono text-xs text-white/55">EXPORT TARGETS</div>
              <div className="mt-1 text-xs text-white/85">React TSX · llms-full.txt · MCP Schema</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GwdHeroLab;
