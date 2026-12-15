import React, { useEffect, useRef, useState } from 'react';

export interface GwdNoiseOverlayProps {
  opacity?: number;
  grainSize?: number;
  refreshFps?: number;
  tintColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdNoiseOverlay: React.FC<GwdNoiseOverlayProps> = ({
  opacity = 0.14,
  grainSize = 2,
  refreshFps = 12,
  tintColor = '#e2e8f0',
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pixel = Math.max(1, Math.min(6, Math.round(Number(grainSize) || 2)));
    let width = Math.max(200, container.clientWidth || 560);
    let height = Math.max(200, container.clientHeight || 300);
    let timerId = 0;

    const resize = () => {
      width = Math.max(200, container.clientWidth || 560);
      height = Math.max(200, container.clientHeight || 300);
      canvas.width = Math.max(32, Math.floor(width / pixel));
      canvas.height = Math.max(32, Math.floor(height / pixel));
    };

    const paintNoise = (seed: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const image = ctx.createImageData(w, h);
      const data = image.data;
      let state = (seed * 1664525 + 1013904223) >>> 0;
      for (let i = 0; i < data.length; i += 4) {
        state = (state * 1664525 + 1013904223) >>> 0;
        const val = (state >>> 24) & 0xff;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = val > 128 ? 200 : 80;
      }
      ctx.putImageData(image, 0, 0);
    };

    resize();
    paintNoise(42);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        resize();
        paintNoise(42);
      });
      observer.observe(container);
    }

    if (!isReduced && refreshFps > 0) {
      let frame = 1;
      const intervalMs = Math.max(40, Math.round(1000 / Math.min(30, refreshFps)));
      timerId = window.setInterval(() => {
        frame += 1;
        paintNoise(frame * 17);
      }, intervalMs);
    }

    return () => {
      if (timerId) window.clearInterval(timerId);
      observer?.disconnect();
    };
  }, [grainSize, refreshFps, isReduced]);

  return (
    <div
      ref={containerRef}
      data-testid="gwd-noise-overlay"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative flex min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#121622] via-[#0b0e16] to-[#08090d] p-6 text-[#f4f1eb] ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
        style={{ opacity: Math.max(0, Math.min(0.6, Number(opacity) || 0.14)), imageRendering: 'pixelated' }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/65">
          GWD // PROCEDURAL GRAIN
        </span>
        <span
          className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[11px]"
          style={{ color: tintColor }}
        >
          {Math.round(opacity * 100)}% OPACITY
        </span>
      </div>
      <div className="relative z-10 max-w-md">
        <h3 className="font-serif text-3xl tracking-tight text-[#f4f1eb]">
          Tactile micro-texture without image assets.
        </h3>
        <p className="mt-2 text-sm text-white/65">
          Deterministic Canvas 2D LCG film grain that adds atmospheric depth across dark-first surfaces.
        </p>
      </div>
    </div>
  );
};

export default GwdNoiseOverlay;
