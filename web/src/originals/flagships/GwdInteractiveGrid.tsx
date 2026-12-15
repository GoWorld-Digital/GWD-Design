import React, { useEffect, useRef, useState } from 'react';

export interface GwdInteractiveGridProps {
  spacing?: number;
  dotRadius?: number;
  spotlightRadius?: number;
  showLines?: boolean;
  showHud?: boolean;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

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

export const GwdInteractiveGrid: React.FC<GwdInteractiveGridProps> = ({
  spacing = 32,
  dotRadius = 1.6,
  spotlightRadius = 190,
  showLines = true,
  showHud = true,
  accentColor = '#93c5fd',
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const ripplesRef = useRef<RippleWave[]>([]);
  const [coords, setCoords] = useState<{ x: number; y: number; cell: string }>({
    x: 0,
    y: 0,
    cell: '00:00',
  });
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gap = Math.max(16, Math.min(64, Number(spacing) || 32));
    const baseRadius = Math.max(0.8, Math.min(5, Number(dotRadius) || 1.6));
    const spotR = Math.max(60, Math.min(360, Number(spotlightRadius) || 190));

    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawGrid = (dt: number) => {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      if (!isReduced) {
        const waves = ripplesRef.current;
        for (let i = waves.length - 1; i >= 0; i--) {
          waves[i].radius += dt * 320;
          waves[i].alpha -= dt * 0.9;
          if (waves[i].alpha <= 0) waves.splice(i, 1);
        }
      }

      if (showLines) {
        ctx.strokeStyle = 'rgba(255,255,255,0.045)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = gap * 0.5; x < width; x += gap) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
        }
        for (let y = gap * 0.5; y < height; y += gap) {
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();
      }

      const px = pointerRef.current.active ? pointerRef.current.x : width * 0.5;
      const py = pointerRef.current.active ? pointerRef.current.y : height * 0.5;

      for (let y = gap * 0.5; y < height; y += gap) {
        for (let x = gap * 0.5; x < width; x += gap) {
          const d = Math.hypot(x - px, y - py);
          const spotlight = pointerRef.current.active ? Math.max(0, 1 - d / spotR) : 0.15;

          let rippleBoost = 0;
          for (const wave of ripplesRef.current) {
            const wd = Math.abs(Math.hypot(x - wave.x, y - wave.y) - wave.radius);
            if (wd < 28) {
              rippleBoost = Math.max(rippleBoost, (1 - wd / 28) * wave.alpha);
            }
          }

          const energy = Math.min(1, spotlight * 0.85 + rippleBoost);
          ctx.fillStyle = energy > 0.18 ? accentColor : '#6b7282';
          ctx.globalAlpha = 0.25 + energy * 0.75;
          ctx.beginPath();
          ctx.arc(x, y, baseRadius + energy * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    drawGrid(0);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawGrid(0);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        drawGrid(dt);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [spacing, dotRadius, spotlightRadius, showLines, accentColor, isReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    pointerRef.current = { x, y, active: true };
    const col = String(Math.floor(x / Math.max(16, spacing))).padStart(2, '0');
    const row = String(Math.floor(y / Math.max(16, spacing))).padStart(2, '0');
    setCoords({ x, y, cell: `${col}:${row}` });
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isReduced) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 4,
      alpha: 1,
    });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      onClick={handleClick}
      data-testid="gwd-interactive-grid"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] cursor-crosshair ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      {showHud && (
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-white/70">
          <span>GWD // COORDINATE GRID · {spacing}PX</span>
          <span>
            X:{coords.x} Y:{coords.y} CELL {coords.cell} · CLICK RIPPLE
          </span>
        </div>
      )}
    </div>
  );
};

export default GwdInteractiveGrid;
