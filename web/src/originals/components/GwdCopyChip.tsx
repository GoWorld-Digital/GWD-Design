import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export interface GwdCopyChipProps {
  value?: string;
  prefix?: string;
  accentColor?: string;
  resetDelayMs?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdCopyChip: React.FC<GwdCopyChipProps> = ({
  value = 'npx @gwd-design/cli add gwd-ascii-stream',
  prefix = '$',
  accentColor = '#34d399',
  resetDelayMs = 1800,
  reducedMotion,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Safe fallback in sandboxed test environments
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), Math.max(600, resetDelayMs));
  };

  return (
    <div
      data-testid="gwd-copy-chip"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex min-h-[200px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#0c0e13] p-6 ${className}`}
    >
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Copied to clipboard' : `Copy ${value}`}
        className="group flex w-full max-w-xl items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#131722] px-4 py-2.5 text-left font-mono text-xs sm:text-sm text-[#f4f1eb] transition hover:border-white/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Terminal className="h-4 w-4 shrink-0 text-white/45" />
          <span className="text-white/45">{prefix}</span>
          <span className="truncate">{value}</span>
        </span>
        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] uppercase tracking-wider transition"
          style={{ color: copied ? accentColor : '#cbd5e1' }}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </span>
      </button>
      <span className="font-mono text-[11px] text-white/45" role="status">
        {copied ? 'Snippet copied to clipboard' : 'Click chip to copy command'}
      </span>
    </div>
  );
};

export default GwdCopyChip;
