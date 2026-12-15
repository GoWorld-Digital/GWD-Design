import { useState } from 'react';
import { ExternalLink, Loader2, RotateCw, ShieldCheck } from 'lucide-react';

export interface PilotIframeAdapterProps {
  pilotUrl?: string;
  title: string;
  minHeight?: number;
}

function sanitizePilotUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Permit local root-relative asset paths (excluding protocol-relative //) or explicit https URLs.
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

export function PilotIframeAdapter({
  pilotUrl,
  title,
  minHeight = 520,
}: PilotIframeAdapterProps) {
  const [reloadCount, setReloadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const safeUrl = sanitizePilotUrl(pilotUrl);

  if (!safeUrl) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#373d4c] bg-[#0c0e13] p-6 text-center">
        <p className="font-mono text-xs uppercase tracking-wider text-amber-300">
          Pilot URL Unavailable
        </p>
        <p className="max-w-md text-xs text-[#9ca3b3]">
          This pilot entry does not have a valid local or HTTPS sandbox target configured.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="pilot-iframe-adapter"
      className="flex w-full flex-col overflow-hidden rounded-xl border border-[#262a34] bg-[#0b0d12]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262a34] bg-[#111318] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            Sandboxed Pilot
          </span>
          <span className="truncate font-mono text-[11px] text-[#9ca3b3]" title={safeUrl}>
            {safeUrl}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setReloadCount((prev) => prev + 1);
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-[11px] text-[#dce6fe] transition hover:border-[#373d4c] hover:bg-[#1e232e]"
            aria-label="Reload pilot iframe"
          >
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            Reload
          </button>

          <a
            href={safeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-[11px] text-[#dce6fe] transition hover:border-[#93c5fd]/50 hover:bg-[#1e232e]"
          >
            Open External
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative w-full bg-[#090a0d]" style={{ minHeight }}>
        {loading && (
          <div
            role="status"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 bg-[#090a0d]/80 font-mono text-xs text-[#9ca3b3]"
          >
            <Loader2 className="h-4 w-4 animate-spin text-[#93c5fd]" aria-hidden="true" />
            <span>Loading sandboxed pilot…</span>
          </div>
        )}

        <iframe
          key={`${safeUrl}-${reloadCount}`}
          src={safeUrl}
          title={`${title} sandboxed pilot preview`}
          sandbox="allow-scripts"
          loading="lazy"
          onLoad={() => setLoading(false)}
          className="block w-full border-0 bg-white"
          style={{ height: minHeight }}
        />
      </div>
    </div>
  );
}
