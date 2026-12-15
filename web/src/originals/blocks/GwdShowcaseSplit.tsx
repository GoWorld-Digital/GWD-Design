import React, { useState } from 'react';
import { Code2, Eye, Shield } from 'lucide-react';

export interface GwdShowcaseSplitProps {
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const STEPS = [
  {
    id: 'inspect',
    Icon: Eye,
    title: '01 · Visual Viewport Inspection',
    summary: 'Verify layout stability at 375px, 768px, and 1440px before exporting.',
    snippet: '<ViewportFrame width={375} reducedMotion={true} />',
  },
  {
    id: 'audit',
    Icon: Shield,
    title: '02 · License & WCAG Guardrails',
    summary: 'Enforce MIT clearance and keyboard navigation standards automatically.',
    snippet: 'commercialUse: "cleared", reducedMotionSupported: true',
  },
  {
    id: 'ship',
    Icon: Code2,
    title: '03 · Zero-Bloat Code Handoff',
    summary: 'Copy self-contained React + TypeScript modules with full prop docs.',
    snippet: 'import { GwdAsciiStream } from "./originals/GwdAsciiStream";',
  },
];

export const GwdShowcaseSplit: React.FC<GwdShowcaseSplitProps> = ({
  accentColor = '#dce6fe',
  reducedMotion = false,
  className = '',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];

  return (
    <section
      data-testid="gwd-showcase-split"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-3">
          {STEPS.map((step, idx) => {
            const Icon = step.Icon;
            const active = idx === activeIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  borderColor: active ? accentColor : 'rgba(255,255,255,0.1)',
                  backgroundColor: active ? '#151926' : '#0f121a',
                }}
                className="flex w-full items-start gap-3 rounded-xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: active ? accentColor : '#94a3b8' }} />
                <div>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1 text-xs text-white/65">{step.summary}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 rounded-xl border border-white/15 bg-[#0e121b] p-5 space-y-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-white/55">
            <span>SPECIFICATION PREVIEW</span>
            <span style={{ color: accentColor }}>{current.id.toUpperCase()}</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/50 p-4 font-mono text-xs sm:text-sm text-[#34d399] break-words">
            {current.snippet}
          </div>
          <p className="text-xs text-white/65">{current.summary}</p>
        </div>
      </div>
    </section>
  );
};

export default GwdShowcaseSplit;
