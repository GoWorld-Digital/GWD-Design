import React, { useEffect, useRef, useState } from 'react';

export interface GwdSegmentedTabsProps {
  accentColor?: string;
  variant?: 'pill' | 'underline';
  reducedMotion?: boolean;
  className?: string;
}

const TAB_ITEMS = [
  {
    id: 'tokens',
    label: 'Design Tokens',
    summary: 'Verified semantic color, radius, and typography tokens ready for Tailwind CSS.',
  },
  {
    id: 'accessibility',
    label: 'WCAG 2.2 AA',
    summary: 'Keyboard arrow navigation, ARIA tablist roles, and automatic reduced-motion handling.',
  },
  {
    id: 'telemetry',
    label: 'Runtime Telemetry',
    summary: 'Zero external animation engine overhead with ResizeObserver indicator alignment.',
  },
];

export const GwdSegmentedTabs: React.FC<GwdSegmentedTabsProps> = ({
  accentColor = '#dce6fe',
  variant = 'pill',
  reducedMotion,
  className = '',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [prefersReduced, setPrefersReduced] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const measureIndicator = () => {
    const activeBtn = btnRefs.current[activeIdx];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
    });
  };

  useEffect(() => {
    measureIndicator();
    if (typeof ResizeObserver === 'undefined' || !listRef.current) return;
    const observer = new ResizeObserver(() => measureIndicator());
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [activeIdx, variant]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % TAB_ITEMS.length;
      setActiveIdx(next);
      btnRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
      setActiveIdx(prev);
      btnRefs.current[prev]?.focus();
    }
  };

  const activeTab = TAB_ITEMS[activeIdx];

  return (
    <div
      data-testid="gwd-segmented-tabs"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`w-full rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label="Studio architecture inspector"
        className={
          variant === 'underline'
            ? 'relative flex flex-wrap gap-2 border-b border-white/10 pb-1'
            : 'relative inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-white/10 bg-[#141821] p-1'
        }
      >
        {indicator.width > 0 && (
          <span
            aria-hidden="true"
            style={{
              left: `${indicator.left}px`,
              width: `${indicator.width}px`,
              backgroundColor: variant === 'underline' ? accentColor : 'rgba(255,255,255,0.12)',
              transition: isReduced ? 'none' : 'left 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={
              variant === 'underline'
                ? 'pointer-events-none absolute bottom-0 h-0.5 rounded-full'
                : 'pointer-events-none absolute top-1 bottom-1 rounded-lg'
            }
          />
        )}

        {TAB_ITEMS.map((tab, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{ color: selected ? accentColor : 'rgba(255,255,255,0.62)' }}
              className="relative z-10 rounded-lg px-3.5 py-1.5 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-4 rounded-lg border border-white/10 bg-[#131720] p-4"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
          {activeTab.id}
        </p>
        <p className="mt-1.5 text-sm text-white/85">{activeTab.summary}</p>
      </div>
    </div>
  );
};

export default GwdSegmentedTabs;
