import React, { useEffect, useRef, useState } from 'react';

export type GradientPalettePreset =
  | 'obsidian-ice'
  | 'emerald-telemetry'
  | 'amber-noir'
  | 'studio-violet';

export interface GwdGradientMotionProps {
  palette?: GradientPalettePreset;
  speed?: number;
  softness?: number;
  grain?: number;
  cursorDrift?: boolean;
  showOverlayLabel?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const PALETTES: Record<GradientPalettePreset, { base: string; stops: [string, string, string] }> = {
  'obsidian-ice': {
    base: '#07090e',
    stops: ['#1d4ed8', '#38bdf8', '#6366f1'],
  },
  'emerald-telemetry': {
    base: '#060b0a',
    stops: ['#059669', '#34d399', '#0ea5e9'],
  },
  'amber-noir': {
    base: '#0c0907',
    stops: ['#d97706', '#fbbf24', '#e11d48'],
  },
  'studio-violet': {
    base: '#09070e',
    stops: ['#7c3aed', '#c084fc', '#3b82f6'],
  },
};

function usePrefersReducedMotion(override?: boolean): boolean {
  const [prefers, setPrefers] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefers(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  return Boolean(override || prefers);
}

export const GwdGradientMotion: React.FC<GwdGradientMotionProps> = ({
  palette = 'obsidian-ice',
  speed = 0.7,
  softness = 68,
  grain = 0.08,
  cursorDrift = true,
  showOverlayLabel = true,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const theme = PALETTES[palette] ?? PALETTES['obsidian-ice'];
    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;
    let time = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStage = (t: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = theme.base;
      ctx.fillRect(0, 0, width, height);

      const blurFactor = Math.max(0.25, Math.min(1.5, (Number(softness) || 68) / 70));
      const pxShift = cursorDrift ? (pointerRef.current.x - 0.5) * width * 0.22 : 0;
      const pyShift = cursorDrift ? (pointerRef.current.y - 0.5) * height * 0.22 : 0;

      ctx.globalCompositeOperation = 'screen';
      const nodes = [
        {
          x: width * (0.3 + 0.18 * Math.sin(t * 0.7)) + pxShift * 0.7,
          y: height * (0.38 + 0.16 * Math.cos(t * 0.55)) + pyShift * 0.7,
          r: Math.max(width, height) * 0.45 * blurFactor,
          color: theme.stops[0],
        },
        {
          x: width * (0.72 + 0.16 * Math.cos(t * 0.6)) - pxShift * 0.5,
          y: height * (0.45 + 0.2 * Math.sin(t * 0.5)) - pyShift * 0.5,
          r: Math.max(width, height) * 0.4 * blurFactor,
          color: theme.stops[1],
        },
        {
          x: width * (0.5 + 0.22 * Math.sin(t * 0.45 + 1.2)) + pxShift * 0.35,
          y: height * (0.68 + 0.15 * Math.cos(t * 0.8 + 0.8)) + pyShift * 0.35,
          r: Math.max(width, height) * 0.42 * blurFactor,
          color: theme.stops[2],
        },
      ];

      for (const orb of nodes) {
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, `${orb.color}aa`);
        grad.addColorStop(0.5, `${orb.color}38`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.globalCompositeOperation = 'source-over';

      const grainAlpha = Math.max(0, Math.min(0.4, Number(grain) || 0));
      if (grainAlpha > 0.01) {
        ctx.fillStyle = `rgba(255,255,255,${(grainAlpha * 0.28).toFixed(3)})`;
        const step = 6;
        for (let y = 0; y < height; y += step) {
          for (let x = ((y + Math.floor(t * 17)) % 2) * 3; x < width; x += step * 2) {
            if (((x * 13 + y * 7) % 11) > 7) {
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }
    };

    configureCanvas();
    drawStage(0.4);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawStage(0.4);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt * Math.max(0.05, Number(speed) || 0.7);
        drawStage(time);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [palette, speed, softness, grain, cursorDrift, isReduced]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (!cursorDrift) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect || !rect.width || !rect.height) return;
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }}
      data-testid="gwd-gradient-motion"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      {showOverlayLabel && (
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5">
          <span className="inline-flex w-fit items-center rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#f4f1eb]/90 backdrop-blur-md">
            GWD // AURORA STAGE · {palette}
          </span>
          <div className="max-w-md">
            <p className="font-serif text-3xl text-[#f4f1eb] tracking-tight">
              Restrained chromatic depth.
            </p>
            <p className="mt-1 text-xs text-white/70">
              Multi-stop procedural light stage with cursor drift &amp; zero external shader blobs.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GwdGradientMotion;
