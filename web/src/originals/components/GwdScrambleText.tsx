import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

export type ScrambleGlyphSet = 'hex' | 'ascii' | 'binary';
export type ScrambleTrigger = 'mount' | 'hover' | 'click';

export interface GwdScrambleTextProps {
  text?: string;
  speedMs?: number;
  glyphSet?: ScrambleGlyphSet;
  triggerMode?: ScrambleTrigger;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const GLYPHS: Record<ScrambleGlyphSet, string> = {
  hex: '0123456789ABCDEF',
  ascii: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*+',
  binary: '01',
};

export const GwdScrambleText: React.FC<GwdScrambleTextProps> = ({
  text = 'SYSTEM PROTOCOL VERIFIED',
  speedMs = 34,
  glyphSet = 'hex',
  triggerMode = 'mount',
  accentColor = '#34d399',
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const runScramble = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (isReduced) {
      setDisplayText(text);
      return;
    }

    const pool = GLYPHS[glyphSet] ?? GLYPHS.hex;
    let iteration = 0;
    const stepMs = Math.max(14, Math.min(120, Number(speedMs) || 34));

    timerRef.current = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < iteration) return text[idx];
          return pool[Math.floor(Math.random() * pool.length)];
        })
        .join('');
      setDisplayText(next);
      iteration += 0.5;
      if (iteration > text.length) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplayText(text);
      }
    }, stepMs);
  }, [text, speedMs, glyphSet, isReduced]);

  useEffect(() => {
    if (triggerMode === 'mount') {
      runScramble();
    } else {
      setDisplayText(text);
    }
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [text, triggerMode, runScramble]);

  return (
    <div
      data-testid="gwd-scramble-text"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      onMouseEnter={() => {
        if (triggerMode === 'hover') runScramble();
      }}
      className={`flex w-full flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
          GWD // SCRAMBLE TEXT · {glyphSet}
        </span>
        <button
          type="button"
          onClick={runScramble}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80 transition hover:border-white/35 hover:text-white"
        >
          <Sparkles className="h-3 w-3" />
          Decode
        </button>
      </div>

      <p
        className="break-words font-mono text-2xl font-semibold tracking-wider sm:text-3xl"
        style={{ color: accentColor }}
      >
        {displayText}
      </p>

      <div className="text-xs font-mono text-white/50">
        Trigger: {triggerMode} · Step: {speedMs}ms
      </div>
    </div>
  );
};

export default GwdScrambleText;
