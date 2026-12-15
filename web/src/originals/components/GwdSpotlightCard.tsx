import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export interface GwdSpotlightCardProps {
  badge?: string;
  title?: string;
  description?: string;
  spotlightColor?: string;
  spotlightRadius?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdSpotlightCard: React.FC<GwdSpotlightCardProps> = ({
  badge = 'GWD VERIFIED MODULE',
  title = 'Cursor-Tracked Surface Illumination',
  description = 'Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates.',
  spotlightColor = '#93c5fd',
  spotlightRadius = 220,
  reducedMotion,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 160, y: 100, active: false });
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  return (
    <div
      ref={cardRef}
      data-testid="gwd-spotlight-card"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      onPointerMove={(e) => {
        if (isReduced || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-white/15 bg-[#0d1017] p-6 text-[#f4f1eb] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active && !isReduced ? 1 : 0.28,
          background: `radial-gradient(${spotlightRadius}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}2b, transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex flex-col gap-4">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: spotlightColor }} />
          {badge}
        </span>
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-white/65">{description}</p>
        <div className="pt-2 flex items-center justify-between border-t border-white/10 font-mono text-[11px] text-white/50">
          <span>RADIUS {spotlightRadius}PX</span>
          <span>CONTRAST AA</span>
        </div>
      </div>
    </div>
  );
};

export default GwdSpotlightCard;
