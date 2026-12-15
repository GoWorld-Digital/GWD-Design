import React, { useEffect, useRef, useState } from 'react';

export interface GwdOrbitTelemetryProps {
  rings?: number;
  speed?: number;
  tiltDeg?: number;
  accentColor?: string;
  satelliteCount?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdOrbitTelemetry: React.FC<GwdOrbitTelemetryProps> = ({
  rings = 5,
  speed = 0.75,
  tiltDeg = 26,
  accentColor = '#93c5fd',
  satelliteCount = 6,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ yaw: number; pitch: number; dragging: boolean; lastX: number; lastY: number }>({
    yaw: 0.4,
    pitch: (tiltDeg * Math.PI) / 180,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });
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
    dragRef.current.pitch = (Number(tiltDeg) * Math.PI) / 180;
  }, [tiltDeg]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(220, container.clientHeight || 340);
    let rafId = 0;
    let time = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(220, container.clientHeight || 340);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (x: number, y: number, z: number, yaw: number, pitch: number, radius: number) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;

      const fov = 3.2;
      const scale = fov / (fov + z2);
      return {
        sx: width * 0.5 + x1 * radius * scale,
        sy: height * 0.5 + y2 * radius * scale,
        depth: z2,
      };
    };

    const drawOrbit = (t: number) => {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      const radius = Math.min(width, height) * 0.34;
      const yaw = dragRef.current.yaw + (isReduced ? 0 : t * 0.65);
      const pitch = dragRef.current.pitch;
      const ringTotal = Math.max(2, Math.min(10, Math.round(Number(rings) || 5)));

      // Latitude wireframe rings
      for (let r = 1; r <= ringTotal; r++) {
        const lat = ((r / (ringTotal + 1)) - 0.5) * Math.PI;
        const ringR = Math.cos(lat);
        const y = Math.sin(lat);
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const theta = (s / 48) * Math.PI * 2;
          const pt = project(Math.cos(theta) * ringR, y, Math.sin(theta) * ringR, yaw, pitch, radius);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let m = 0; m < 6; m++) {
        const lon = (m / 6) * Math.PI;
        ctx.strokeStyle = '#dce6fe';
        ctx.globalAlpha = 0.16;
        ctx.beginPath();
        for (let s = 0; s <= 40; s++) {
          const theta = (s / 40) * Math.PI * 2;
          const x = Math.cos(theta) * Math.cos(lon);
          const y = Math.sin(theta);
          const z = Math.cos(theta) * Math.sin(lon);
          const pt = project(x, y, z, yaw, pitch, radius);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }

      // Orbiting telemetry satellites
      const sats = Math.max(1, Math.min(12, Math.round(Number(satelliteCount) || 6)));
      for (let s = 0; s < sats; s++) {
        const orbitAngle = t * (0.9 + s * 0.14) + s * 1.1;
        const inc = (s - sats / 2) * 0.28;
        const rOrbit = 1.24;
        const x = Math.cos(orbitAngle) * rOrbit;
        const y = Math.sin(orbitAngle) * Math.sin(inc) * rOrbit;
        const z = Math.sin(orbitAngle) * Math.cos(inc) * rOrbit;
        const pt = project(x, y, z, yaw * 0.4, pitch, radius);
        ctx.globalAlpha = pt.depth < 0 ? 0.95 : 0.45;
        ctx.fillStyle = s % 2 === 0 ? '#34d399' : accentColor;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.depth < 0 ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    drawOrbit(0.5);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawOrbit(0.5);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt * Math.max(0.05, Number(speed) || 0.75);
        drawOrbit(time);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [rings, speed, tiltDeg, accentColor, satelliteCount, isReduced]);

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        dragRef.current.dragging = true;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.dragging) return;
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        dragRef.current.yaw += dx * 0.008;
        dragRef.current.pitch = Math.max(-1.2, Math.min(1.2, dragRef.current.pitch + dy * 0.008));
      }}
      onPointerUp={() => {
        dragRef.current.dragging = false;
      }}
      onPointerLeave={() => {
        dragRef.current.dragging = false;
      }}
      data-testid="gwd-orbit-telemetry"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] cursor-grab active:cursor-grabbing ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
        <span>GWD // 3D ORBIT TELEMETRY · {satelliteCount} SATS</span>
        <span>DRAG TO ROTATE</span>
      </div>
    </div>
  );
};

export default GwdOrbitTelemetry;
