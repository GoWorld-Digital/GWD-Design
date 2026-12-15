import React, { useState } from 'react';
import { Cpu, Gauge, Lock, Sparkles } from 'lucide-react';

export interface GwdFeaturesBentoProps {
  heading?: string;
  accentColor?: string;
  compact?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const FEATURES = [
  {
    id: 'orig',
    span: 'md:col-span-2',
    Icon: Sparkles,
    tag: '01 / IP CLEARANCE',
    title: 'Original GWD Canvas & UI Primitives',
    body: 'Authored cleanly on React, TypeScript, and Canvas 2D with zero restricted Commons Clause dependencies.',
  },
  {
    id: 'perf',
    span: '',
    Icon: Gauge,
    tag: '02 / TELEMETRY',
    title: 'Adaptive ResizeObserver',
    body: 'Every canvas recalibrates DPR cleanly across 375px, 768px, and 1440px stages.',
  },
  {
    id: 'sec',
    span: '',
    Icon: Lock,
    tag: '03 / GOVERNANCE',
    title: 'License Firewall Ready',
    body: 'Clear separation between cleared originals and link-only external references.',
  },
  {
    id: 'ai',
    span: 'md:col-span-2',
    Icon: Cpu,
    tag: '04 / AGENT CONTEXT',
    title: 'Deterministic MCP & llms.txt Context',
    body: 'Machine-readable props, accessibility notes, and verified code snippets exposed directly to coding assistants.',
  },
];

export const GwdFeaturesBento: React.FC<GwdFeaturesBentoProps> = ({
  heading = 'Engineered for production review',
  accentColor = '#34d399',
  compact = false,
  reducedMotion = false,
  className = '',
}) => {
  const [selectedId, setSelectedId] = useState('orig');

  return (
    <section
      data-testid="gwd-features-bento"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] ${compact ? 'p-5' : 'p-6 sm:p-8'} text-[#f4f1eb] ${className}`}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            CAPABILITY MATRIX
          </span>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl tracking-tight">{heading}</h2>
        </div>
        <span className="font-mono text-xs text-white/50">Active: {selectedId}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURES.map(({ id, span, Icon, tag, title, body }) => {
          const active = selectedId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedId(id)}
              style={{ borderColor: active ? accentColor : 'rgba(255,255,255,0.1)' }}
              className={`group rounded-xl border bg-[#111520] p-5 text-left transition hover:bg-[#151a27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${span}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                  {tag}
                </span>
                <Icon className="h-4 w-4" style={{ color: active ? accentColor : '#94a3b8' }} />
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{body}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default GwdFeaturesBento;
