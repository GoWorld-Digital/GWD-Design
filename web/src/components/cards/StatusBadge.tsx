import type { CommercialUse, ResourceStatus } from '../../types/catalog';

interface StatusBadgeProps {
  status: ResourceStatus;
  commercialUse?: CommercialUse;
  hasLivePreview?: boolean;
  compact?: boolean;
}

const STATUS_STYLES: Record<
  ResourceStatus,
  { label: string; className: string; dotColor: string }
> = {
  GWD_ORIGINAL: {
    label: 'GWD ORIGINAL',
    className: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
    dotColor: 'bg-emerald-400',
  },
  PRODUCTION_READY: {
    label: 'PRODUCTION READY',
    className: 'border-sky-400/35 bg-sky-400/10 text-sky-200',
    dotColor: 'bg-sky-400',
  },
  APPROVED: {
    label: 'APPROVED',
    className: 'border-teal-400/35 bg-teal-400/10 text-teal-200',
    dotColor: 'bg-teal-400',
  },
  ADAPTED: {
    label: 'ADAPTED',
    className: 'border-indigo-400/35 bg-indigo-400/10 text-indigo-200',
    dotColor: 'bg-indigo-400',
  },
  EVALUATED: {
    label: 'EVALUATED',
    className: 'border-amber-400/35 bg-amber-400/10 text-amber-200',
    dotColor: 'bg-amber-400',
  },
  REFERENCE: {
    label: 'REFERENCE',
    className: 'border-slate-500/40 bg-slate-500/10 text-slate-300',
    dotColor: 'bg-slate-400',
  },
  DEPRECATED: {
    label: 'DEPRECATED',
    className: 'border-zinc-600/40 bg-zinc-700/20 text-zinc-400 line-through',
    dotColor: 'bg-zinc-500',
  },
  REQUIRES_REVIEW: {
    label: 'REQUIRES REVIEW',
    className: 'border-orange-400/35 bg-orange-400/10 text-orange-200',
    dotColor: 'bg-orange-400',
  },
};

export function StatusBadge({
  status,
  commercialUse,
  hasLivePreview,
  compact = false,
}: StatusBadgeProps) {
  const isRestrictedLinkOnly = commercialUse === 'restricted-no-redistribution';

  const meta = isRestrictedLinkOnly
    ? {
        label: 'REFERENCE · Link-Only',
        className: 'border-rose-400/35 bg-rose-500/10 text-rose-200',
        dotColor: 'bg-rose-400',
      }
    : STATUS_STYLES[status];

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border font-mono uppercase tracking-wider ${
          compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
        } ${meta.className}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`} aria-hidden="true" />
        {meta.label}
      </span>

      {hasLivePreview && (
        <span
          className={`inline-flex items-center gap-1 rounded-full border border-[#93c5fd]/30 bg-[#93c5fd]/10 font-mono uppercase tracking-wider text-[#dce6fe] ${
            compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#93c5fd]" aria-hidden="true" />
          Live
        </span>
      )}
    </div>
  );
}

export function CommercialUseBadge({ commercialUse }: { commercialUse: CommercialUse }) {
  switch (commercialUse) {
    case 'cleared':
      return (
        <span className="inline-flex items-center rounded border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
          Commercial Cleared
        </span>
      );
    case 'attribution-required':
      return (
        <span className="inline-flex items-center rounded border border-amber-400/25 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-200">
          Attribution / Ref Media
        </span>
      );
    case 'restricted-no-redistribution':
      return (
        <span className="inline-flex items-center rounded border border-rose-400/30 bg-rose-500/10 px-1.5 py-0.5 font-mono text-[10px] text-rose-200">
          No Redistribution
        </span>
      );
    case 'pending-owner-decision':
    default:
      return (
        <span className="inline-flex items-center rounded border border-orange-400/25 bg-orange-400/10 px-1.5 py-0.5 font-mono text-[10px] text-orange-200">
          License Pending
        </span>
      );
  }
}
