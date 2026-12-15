import { AlertTriangle, RotateCcw, SearchX } from 'lucide-react';

export function CatalogLoadingState({ label = 'Loading GWD-Design catalog…' }: { label?: string }) {
  return (
    <div className="space-y-6 py-8" role="status" aria-live="polite">
      <div className="flex items-center gap-3 font-mono text-xs text-[#9ca3b3]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#93c5fd]" />
        <span>{label}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-72 animate-pulse rounded-xl border border-[#262a34] bg-[#111318]"
          />
        ))}
      </div>
    </div>
  );
}

export function CatalogErrorState({
  error,
  onRetry,
}: {
  error: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="my-8 flex flex-col items-start gap-4 rounded-xl border border-rose-500/35 bg-rose-500/10 p-6 text-sm text-rose-100"
    >
      <div className="flex items-center gap-2 font-semibold">
        <AlertTriangle className="h-4 w-4 text-rose-300" />
        Unable to load catalog payload
      </div>
      <p className="font-mono text-xs text-rose-200/90">{error}</p>
      <p className="text-xs text-[#d4d8e2]">
        Ensure <code className="font-mono">python scripts/build_catalog.py</code> has generated{' '}
        <code className="font-mono">web/public/data/catalog.json</code>.
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#f4f1eb] hover:border-rose-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry fetch
        </button>
      )}
    </div>
  );
}

export function EmptyResultsState({
  title = 'No matching resources',
  description = 'Try clearing active filters or searching a broader component, tag, or framework term.',
  onReset,
}: {
  title?: string;
  description?: string;
  onReset?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#2f3545] bg-[#111318]/60 px-6 py-16 text-center">
      <SearchX className="mb-3 h-8 w-8 text-[#6b7282]" aria-hidden="true" />
      <h2 className="text-base font-semibold text-[#f4f1eb]">{title}</h2>
      <p className="mt-1 max-w-md text-xs text-[#9ca3b3]">{description}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 rounded-lg border border-[#373d4c] bg-[#171a21] px-3.5 py-2 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/60"
        >
          Reset all filters
        </button>
      )}
    </div>
  );
}
