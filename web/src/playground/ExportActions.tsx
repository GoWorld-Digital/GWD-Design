import { useState } from 'react';
import {
  Bot,
  Check,
  Code2,
  Download,
  FileJson,
  FileText,
  Lock,
  Terminal,
} from 'lucide-react';
import type { CatalogResource } from '../types/catalog';
import { copyToClipboard, downloadTextFile } from '../lib/catalog';
import { getVerifiedCodeVariants } from './CodePanel';

export interface ExportActionsProps {
  resource: CatalogResource;
  activeVariantIndex?: number;
}

type ActionKey = 'code' | 'prompt' | 'install' | 'docs';

export function ExportActions({
  resource,
  activeVariantIndex = 0,
}: ExportActionsProps) {
  const [copiedAction, setCopiedAction] = useState<ActionKey | null>(null);

  const verifiedVariants = getVerifiedCodeVariants(resource);
  const activeVariant =
    verifiedVariants[
      Math.min(Math.max(0, activeVariantIndex), Math.max(0, verifiedVariants.length - 1))
    ];

  const isCommercialDownloadAllowed =
    resource.commercialUse === 'cleared' || resource.commercialUse === 'attribution-required';
  const canDownloadCode = Boolean(activeVariant && isCommercialDownloadAllowed);
  const canCopyCode = Boolean(activeVariant);

  const codeBlockReason =
    resource.commercialUse === 'restricted-no-redistribution'
      ? 'Disabled: restricted-no-redistribution license boundary prohibits code redistribution'
      : !activeVariant
        ? 'No verified code snippet is available for this entry'
        : undefined;

  const downloadBlockReason = !isCommercialDownloadAllowed
    ? `Direct code download disabled (${resource.commercialUse} license boundary)`
    : !activeVariant
      ? 'No verified code snippet is available to download'
      : undefined;

  const triggerCopy = async (key: ActionKey, text: string) => {
    if (!text) return;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedAction(key);
      window.setTimeout(() => {
        setCopiedAction((curr) => (curr === key ? null : curr));
      }, 2000);
    }
  };

  const handleExportContext = () => {
    const payload = JSON.stringify(resource.aiContext, null, 2);
    downloadTextFile(
      `${resource.id}.context.json`,
      payload,
      'application/json;charset=utf-8',
    );
  };

  const handleDownloadCode = () => {
    if (!canDownloadCode || !activeVariant) return;
    downloadTextFile(
      activeVariant.filename,
      activeVariant.code,
      'text/plain;charset=utf-8',
    );
  };

  return (
    <div
      data-testid="export-actions"
      aria-label="Component export and copy actions"
      className="flex flex-wrap items-center gap-2"
    >
      {/* 1. Copy Code */}
      <button
        type="button"
        disabled={!canCopyCode}
        onClick={() => activeVariant && triggerCopy('code', activeVariant.code)}
        title={codeBlockReason ?? `Copy ${activeVariant?.filename ?? 'code'}`}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#2f3545] bg-[#171a21] px-3 py-2 font-mono text-xs font-medium text-[#dce6fe] transition hover:border-[#93c5fd]/60 hover:bg-[#1e2432] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {copiedAction === 'code' ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Copied Code</span>
          </>
        ) : !canCopyCode ? (
          <>
            <Lock className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
            <span>Copy Code</span>
          </>
        ) : (
          <>
            <Code2 className="h-3.5 w-3.5 text-[#93c5fd]" aria-hidden="true" />
            <span>Copy Code</span>
          </>
        )}
      </button>

      {/* 2. Copy AI Prompt */}
      <button
        type="button"
        disabled={!resource.aiPrompt}
        onClick={() => triggerCopy('prompt', resource.aiPrompt)}
        title="Copy structured AI implementation prompt"
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3 py-2 font-mono text-xs text-[#dce6fe] transition hover:border-[#373d4c] hover:bg-[#171a21] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {copiedAction === 'prompt' ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Copied AI Prompt</span>
          </>
        ) : (
          <>
            <Bot className="h-3.5 w-3.5 text-[#93c5fd]" aria-hidden="true" />
            <span>Copy AI Prompt</span>
          </>
        )}
      </button>

      {/* 3. Copy Installation Command */}
      <button
        type="button"
        disabled={!resource.install.command}
        onClick={() => triggerCopy('install', resource.install.command)}
        title={
          resource.install.command
            ? `Copy install command: ${resource.install.command}`
            : 'No install command configured'
        }
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3 py-2 font-mono text-xs text-[#dce6fe] transition hover:border-[#373d4c] hover:bg-[#171a21] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {copiedAction === 'install' ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Copied Install Cmd</span>
          </>
        ) : (
          <>
            <Terminal className="h-3.5 w-3.5 text-[#9ca3b3]" aria-hidden="true" />
            <span>Copy Install Command</span>
          </>
        )}
      </button>

      {/* 4. Copy Documentation (Markdown) */}
      <button
        type="button"
        disabled={!resource.documentationMarkdown}
        onClick={() => triggerCopy('docs', resource.documentationMarkdown)}
        title="Copy full Markdown documentation"
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3 py-2 font-mono text-xs text-[#dce6fe] transition hover:border-[#373d4c] hover:bg-[#171a21] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {copiedAction === 'docs' ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Copied Docs</span>
          </>
        ) : (
          <>
            <FileText className="h-3.5 w-3.5 text-[#9ca3b3]" aria-hidden="true" />
            <span>Copy Documentation</span>
          </>
        )}
      </button>

      {/* 5. Export Component Context (.context.json) */}
      <button
        type="button"
        onClick={handleExportContext}
        title={`Download ${resource.id}.context.json`}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3 py-2 font-mono text-xs text-[#dce6fe] transition hover:border-[#373d4c] hover:bg-[#171a21]"
      >
        <FileJson className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
        <span>Export Context JSON</span>
      </button>

      {/* 6. Direct Code Download (gated by license + verified code) */}
      <button
        type="button"
        disabled={!canDownloadCode}
        onClick={handleDownloadCode}
        title={downloadBlockReason ?? `Download ${activeVariant?.filename}`}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-xs transition ${
          canDownloadCode
            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400/60 hover:bg-emerald-500/20'
            : 'cursor-not-allowed border-rose-500/25 bg-rose-500/5 text-rose-200/60 opacity-70'
        }`}
      >
        {canDownloadCode ? (
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Lock className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
        )}
        <span>Download Code</span>
      </button>
    </div>
  );
}
