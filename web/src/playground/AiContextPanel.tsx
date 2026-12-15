import { useMemo, useState } from 'react';
import { Bot, Check, Copy, Download, ExternalLink, FileJson, FileText } from 'lucide-react';
import type { CatalogResource } from '../types/catalog';
import { copyToClipboard, downloadTextFile } from '../lib/catalog';

export interface AiContextPanelProps {
  resource: CatalogResource;
  mode?: 'instructions' | 'context' | 'both';
}

export function AiContextPanel({ resource, mode = 'both' }: AiContextPanelProps) {
  const [copiedSection, setCopiedSection] = useState<'prompt' | 'json' | null>(null);

  const formattedJson = useMemo(
    () => JSON.stringify(resource.aiContext, null, 2),
    [resource.aiContext],
  );

  const componentJsonUrl = `/data/components/${encodeURIComponent(resource.id)}.json`;
  const componentMdUrl = `/data/components/${encodeURIComponent(resource.id)}.md`;

  const handleCopy = async (kind: 'prompt' | 'json', text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedSection(kind);
      window.setTimeout(() => {
        setCopiedSection((curr) => (curr === kind ? null : curr));
      }, 2000);
    }
  };

  return (
    <div data-testid="ai-context-panel" className="space-y-5">
      {/* Static Machine-Readable Endpoints Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#262a34] bg-[#111318] px-4 py-3 text-xs">
        <div className="flex items-center gap-2 font-mono text-[#dce6fe]">
          <Bot className="h-4 w-4 text-[#93c5fd]" aria-hidden="true" />
          <span>Agent-Ready Machine Endpoints</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <a
            href={componentJsonUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#262a34] bg-[#0b0d12] px-2.5 py-1 text-[#dce6fe] transition hover:border-[#93c5fd]/50"
          >
            <FileJson className="h-3.5 w-3.5 text-[#93c5fd]" aria-hidden="true" />
            <span>/data/components/{resource.id}.json</span>
            <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
          </a>

          <a
            href={componentMdUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#262a34] bg-[#0b0d12] px-2.5 py-1 text-[#dce6fe] transition hover:border-[#93c5fd]/50"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
            <span>/data/components/{resource.id}.md</span>
            <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </div>

      {(mode === 'instructions' || mode === 'both') && (
        <section className="overflow-hidden rounded-xl border border-[#262a34] bg-[#0d1016]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262a34] bg-[#111318] px-4 py-2.5">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                AI Implementation Instructions
              </h3>
              <p className="text-[11px] text-[#6b7282]">
                Structured prompt spec ready for coding agents and design workflows
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('prompt', resource.aiPrompt)}
              disabled={!resource.aiPrompt}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/50 disabled:opacity-45"
            >
              {copiedSection === 'prompt' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied Prompt</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy AI Prompt</span>
                </>
              )}
            </button>
          </div>

          <div className="max-h-[440px] overflow-auto p-4">
            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#d4d8e2]">
              {resource.aiPrompt || 'No structured AI prompt available for this entry.'}
            </pre>
          </div>
        </section>
      )}

      {(mode === 'context' || mode === 'both') && (
        <section className="overflow-hidden rounded-xl border border-[#262a34] bg-[#0d1016]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262a34] bg-[#111318] px-4 py-2.5">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                Machine-Readable AI Context (JSON)
              </h3>
              <p className="text-[11px] text-[#6b7282]">
                Schema metadata, props contract, accessibility flags, and limitations
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('json', formattedJson)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/50"
              >
                {copiedSection === 'json' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    `${resource.id}.context.json`,
                    formattedJson,
                    'application/json;charset=utf-8',
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download .context.json</span>
              </button>
            </div>
          </div>

          <div className="grid gap-2 border-b border-[#262a34] bg-[#101319] px-4 py-3 text-xs sm:grid-cols-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                Reduced Motion
              </span>
              <p className="font-mono text-[#dce6fe]">
                {resource.aiContext.accessibility.reducedMotionSupported
                  ? 'Supported'
                  : 'Review Required'}
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                Keyboard Navigable
              </span>
              <p className="font-mono text-[#dce6fe]">
                {resource.aiContext.accessibility.keyboardNavigable ? 'Yes' : 'Visual / Non-interactive'}
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                Props Documented
              </span>
              <p className="font-mono text-[#dce6fe]">{resource.aiContext.props.length} props</p>
            </div>
          </div>

          <div className="max-h-[440px] overflow-auto p-4">
            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#93c5fd]">
              {formattedJson}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}
