import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Copy, ExternalLink, FileCode2, ShieldAlert } from 'lucide-react';
import type { CatalogResource, CodeVariant } from '../types/catalog';
import { copyToClipboard } from '../lib/catalog';

export interface CodePanelProps {
  resource: CatalogResource;
  activeVariantIndex?: number;
  onSelectVariant?: (index: number) => void;
}

export function getVerifiedCodeVariants(resource: CatalogResource): CodeVariant[] {
  if (resource.commercialUse === 'restricted-no-redistribution') {
    return [];
  }
  return (resource.codeVariants ?? []).filter((variant) => variant.verified === true);
}

export function CodePanel({
  resource,
  activeVariantIndex,
  onSelectVariant,
}: CodePanelProps) {
  const verifiedVariants = getVerifiedCodeVariants(resource);
  const [internalIndex, setInternalIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedIndex =
    typeof activeVariantIndex === 'number'
      ? Math.min(Math.max(0, activeVariantIndex), Math.max(0, verifiedVariants.length - 1))
      : Math.min(Math.max(0, internalIndex), Math.max(0, verifiedVariants.length - 1));

  useEffect(() => {
    setInternalIndex(0);
  }, [resource.id]);

  const handleSelectTab = (idx: number) => {
    setInternalIndex(idx);
    onSelectVariant?.(idx);
  };

  const handleCopy = async (variant: CodeVariant) => {
    const ok = await copyToClipboard(variant.code);
    if (ok) {
      setCopiedKey(variant.filename);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === variant.filename ? null : curr));
      }, 2000);
    }
  };

  const isRestricted = resource.commercialUse === 'restricted-no-redistribution';

  if (isRestricted || verifiedVariants.length === 0) {
    return (
      <div
        data-testid="code-license-boundary"
        role="region"
        aria-label="License boundary notice"
        className="space-y-4 rounded-xl border border-rose-500/30 bg-[#141016] p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-400/35 bg-rose-500/15">
              <ShieldAlert className="h-4 w-4 text-rose-300" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-rose-300">
                License Boundary · Source Not Redistributed
              </p>
              <h3 className="text-base font-semibold text-[#f4f1eb]">
                {isRestricted
                  ? 'Upstream license restricts component redistribution'
                  : 'No verified redistributable code snippet attached'}
              </h3>
            </div>
          </div>

          {resource.sourceUrl && (
            <a
              href={resource.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-[#1b141d] px-3 py-1.5 font-mono text-xs text-rose-100 transition hover:border-rose-300"
            >
              View Upstream Repository
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="text-sm leading-relaxed text-[#d4d8e2]">
          {isRestricted
            ? `This entry points to "${resource.source}" under "${resource.license}". Under Commons Clause / upstream redistribution limits, GWD-Design does not mirror, bundle, or serve copy-paste component source code here. Inspect and install directly from the upstream repository if its license fits your end application.`
            : `This entry is tracked as a ${resource.status} specification or standalone reference (${resource.license}). Use the AI Instructions, Documentation, or upstream link instead of unverified snippets.`}
        </p>

        {resource.licenseStatus && (
          <p className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-xs text-[#9ca3b3]">
            Governance note: {resource.licenseStatus}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          <Link
            to="/originals"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-emerald-200 transition hover:bg-emerald-500/20"
          >
            Browse Commercially Cleared GWD Originals
          </Link>
        </div>
      </div>
    );
  }

  const activeVariant = verifiedVariants[selectedIndex] ?? verifiedVariants[0];
  const lines = activeVariant.code.split('\n');

  return (
    <div
      data-testid="code-panel"
      className="overflow-hidden rounded-xl border border-[#262a34] bg-[#0d1016]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262a34] bg-[#111318] px-3 py-2">
        <div role="tablist" aria-label="Verified code variants" className="flex flex-wrap gap-1.5">
          {verifiedVariants.map((variant, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={`${variant.language}-${variant.filename}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(idx)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs transition ${
                  active
                    ? 'border-[#93c5fd]/55 bg-[#1a202c] text-[#dce6fe]'
                    : 'border-[#262a34] bg-[#0b0d12] text-[#9ca3b3] hover:text-[#f4f1eb]'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{variant.label}</span>
                <span className="rounded bg-black/40 px-1 text-[10px] uppercase opacity-75">
                  {variant.language}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            Verified · {activeVariant.filename}
          </span>

          <button
            type="button"
            onClick={() => handleCopy(activeVariant)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/50"
          >
            {copiedKey === activeVariant.filename ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="max-h-[540px] overflow-auto bg-[#090b0f] p-4 font-mono text-xs leading-6 text-[#e5e9f0]">
        <pre className="m-0">
          <code>
            {lines.map((line, index) => (
              <div key={index} className="table-row">
                <span className="table-cell select-none pr-4 text-right text-[11px] text-[#4b5563]">
                  {index + 1}
                </span>
                <span className="table-cell whitespace-pre">{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
