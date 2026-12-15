import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

export type CursorStyle = 'bar' | 'block' | 'underscore';

export interface GwdTypewriterStreamProps {
  text?: string;
  charDelayMs?: number;
  pauseMs?: number;
  cursorStyle?: CursorStyle;
  loop?: boolean;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdTypewriterStream: React.FC<GwdTypewriterStreamProps> = ({
  text = 'Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production',
  charDelayMs = 36,
  pauseMs = 1200,
  cursorStyle = 'bar',
  loop = true,
  accentColor = '#93c5fd',
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const phrases = React.useMemo(
    () =>
      text
        .split('|')
        .map((part) => part.trim())
        .filter(Boolean),
    [text],
  );
  const safePhrases = phrases.length > 0 ? phrases : ['Ready for production'];

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);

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
    setPhraseIdx(0);
    setCharCount(0);
  }, [text]);

  useEffect(() => {
    const active = safePhrases[phraseIdx % safePhrases.length];
    if (isReduced) {
      setCharCount(active.length);
      return;
    }

    if (charCount < active.length) {
      const id = window.setTimeout(
        () => setCharCount((c) => c + 1),
        Math.max(10, Math.min(140, Number(charDelayMs) || 36)),
      );
      return () => window.clearTimeout(id);
    }

    if (!loop && phraseIdx >= safePhrases.length - 1) {
      return;
    }

    const pauseId = window.setTimeout(() => {
      setCharCount(0);
      setPhraseIdx((idx) => (idx + 1) % safePhrases.length);
    }, Math.max(400, Number(pauseMs) || 1200));

    return () => window.clearTimeout(pauseId);
  }, [charCount, phraseIdx, safePhrases, charDelayMs, pauseMs, loop, isReduced]);

  const activePhrase = safePhrases[phraseIdx % safePhrases.length];
  const visible = isReduced ? activePhrase : activePhrase.slice(0, charCount);

  const cursorChar = cursorStyle === 'block' ? '█' : cursorStyle === 'underscore' ? '_' : '|';

  return (
    <div
      data-testid="gwd-typewriter-stream"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex w-full flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
          <Terminal className="h-3.5 w-3.5" style={{ color: accentColor }} />
          GWD // TYPEWRITER STREAM
        </span>
        <span className="font-mono text-[11px] text-white/45">
          {phraseIdx + 1}/{safePhrases.length}
        </span>
      </div>

      <div className="min-h-[3.5rem] rounded-lg border border-white/10 bg-black/50 px-4 py-3 font-mono text-base sm:text-lg">
        <span className="text-white/40 mr-2">$</span>
        <span style={{ color: accentColor }}>{visible}</span>
        <span
          aria-hidden="true"
          className={isReduced ? 'opacity-60 ml-0.5' : 'ml-0.5 animate-pulse'}
          style={{ color: accentColor }}
        >
          {cursorChar}
        </span>
      </div>

      <div className="text-xs font-mono text-white/50">
        Separate segments with <code className="text-white/80">|</code> · Delay {charDelayMs}ms
      </div>
    </div>
  );
};

export default GwdTypewriterStream;
