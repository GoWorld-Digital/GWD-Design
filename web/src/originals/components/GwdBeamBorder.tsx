import React, { useEffect, useState } from 'react';

export interface GwdBeamBorderProps {
  title?: string;
  subtitle?: string;
  beamColor?: string;
  durationSec?: number;
  borderWidth?: number;
  glow?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdBeamBorder: React.FC<GwdBeamBorderProps> = ({
  title = 'Continuous Surface Telemetry',
  subtitle = 'Single-pass conic luminance beam wrapped cleanly around architectural containers.',
  beamColor = '#93c5fd',
  durationSec = 4,
  borderWidth = 2,
  glow = true,
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [angle, setAngle] = useState(45);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  useEffect(() => {
    if (isReduced) return;
    let rafId = 0;
    let last = performance.now();
    const degPerSec = 360 / Math.max(1, Number(durationSec) || 4);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAngle((prev) => (prev + dt * degPerSec) % 360);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationSec, isReduced]);

  const pad = Math.max(1, Math.min(5, Number(borderWidth) || 2));

  return (
    <div
      data-testid="gwd-beam-border"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full rounded-xl ${className}`}
      style={{
        padding: `${pad}px`,
        background: `conic-gradient(from ${angle.toFixed(1)}deg at 50% 50%, transparent 0deg, transparent 250deg, ${beamColor} 315deg, #ffffff 345deg, transparent 360deg)`,
        boxShadow: glow ? `0 0 36px -14px ${beamColor}55` : undefined,
      }}
    >
      <div className="relative flex flex-col justify-between gap-4 rounded-[10px] bg-[#0c0e13] p-6 text-[#f4f1eb]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            GWD // BEAM BORDER
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: beamColor }}
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <p className="mt-1.5 text-sm text-white/65">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-white/50">
          <span>CYCLE {durationSec}S</span>
          <span>STROKE {pad}PX</span>
          <span>{isReduced ? 'STATIC BEAM' : 'ACTIVE ORBIT'}</span>
        </div>
      </div>
    </div>
  );
};

export default GwdBeamBorder;
