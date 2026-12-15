import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export type MagneticVariant = 'primary' | 'outline' | 'ghost';

export interface GwdMagneticButtonProps {
  label?: string;
  strength?: number;
  variant?: MagneticVariant;
  accentColor?: string;
  pulseRing?: boolean;
  reducedMotion?: boolean;
  onClick?: () => void;
  className?: string;
}

export const GwdMagneticButton: React.FC<GwdMagneticButtonProps> = ({
  label = 'Launch Workspace',
  strength = 0.35,
  variant = 'primary',
  accentColor = '#dce6fe',
  pulseRing = true,
  reducedMotion,
  onClick,
  className = '',
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState(0);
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

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isReduced || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const pull = Math.max(0, Math.min(0.75, Number(strength) || 0.35));
    setOffset({ x: dx * pull, y: dy * pull });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const buttonStyle: React.CSSProperties =
    variant === 'primary'
      ? { backgroundColor: accentColor, color: '#090a0d', borderColor: accentColor }
      : variant === 'outline'
        ? { backgroundColor: 'transparent', color: accentColor, borderColor: `${accentColor}88` }
        : { backgroundColor: 'rgba(255,255,255,0.06)', color: '#f4f1eb', borderColor: 'transparent' };

  return (
    <div
      data-testid="gwd-magnetic-button"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex min-h-[240px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-[#0c0e13] p-6 ${className}`}
    >
      <div className="relative inline-flex items-center justify-center">
        {pulseRing && !isReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full opacity-35 animate-ping"
            style={{ border: `1px solid ${accentColor}` }}
          />
        )}
        <button
          ref={btnRef}
          type="button"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetOffset}
          onBlur={resetOffset}
          onClick={() => {
            setClicks((c) => c + 1);
            onClick?.();
          }}
          style={{
            ...buttonStyle,
            transform: isReduced
              ? 'none'
              : `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
            transition:
              offset.x === 0 && offset.y === 0
                ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 60ms linear',
          }}
          className="relative inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span>{label}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
        Variant: {variant} · Pull {strength} · Activations: {clicks}
      </span>
    </div>
  );
};

export default GwdMagneticButton;
