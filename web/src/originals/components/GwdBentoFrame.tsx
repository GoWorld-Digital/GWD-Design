import React, { useState } from 'react';

export interface GwdBentoFrameProps {
  columns?: '2' | '3';
  gapDensity?: 'compact' | 'airy';
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const PANELS = [
  { id: 'tokens', span: 'sm:col-span-2', kpi: '100%', title: 'Design Token Coverage', detail: 'Every color, radius, and motion rule mapped to CSS + JSON.' },
  { id: 'a11y', span: '', kpi: 'AA', title: 'Contrast Standard', detail: 'Verified focus outlines and semantic roles.' },
  { id: 'fps', span: '', kpi: '60 FPS', title: 'Motion Budget', detail: 'ResizeObserver + RAF cleanup enforced.' },
  { id: 'mcp', span: 'sm:col-span-2', kpi: 'MCP', title: 'Agent-Ready Context', detail: 'Structured component schemas and llms-full.txt manifests.' },
];

export const GwdBentoFrame: React.FC<GwdBentoFrameProps> = ({
  columns = '3',
  gapDensity = 'airy',
  accentColor = '#dce6fe',
  reducedMotion = false,
  className = '',
}) => {
  const [focusedId, setFocusedId] = useState<string>('tokens');

  const gridCols = columns === '2' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';
  const gapClass = gapDensity === 'compact' ? 'gap-2.5' : 'gap-4';

  return (
    <div
      data-testid="gwd-bento-frame"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-xl border border-white/10 bg-[#0b0d12] p-5 text-[#f4f1eb] ${className}`}
    >
      <div className={`grid ${gridCols} ${gapClass}`}>
        {PANELS.map((panel) => {
          const isFocused = focusedId === panel.id;
          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => setFocusedId(panel.id)}
              className={`rounded-xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${panel.span}`}
              style={{
                borderColor: isFocused ? accentColor : 'rgba(255,255,255,0.1)',
                backgroundColor: isFocused ? '#151923' : '#10131b',
              }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: accentColor }}>
                {panel.kpi}
              </span>
              <h3 className="mt-2 text-sm font-semibold">{panel.title}</h3>
              <p className="mt-1 text-xs text-white/60">{panel.detail}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default GwdBentoFrame;
