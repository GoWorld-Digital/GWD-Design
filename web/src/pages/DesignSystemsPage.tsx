import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, Download, Palette, ShieldCheck } from 'lucide-react';
import type { DesignSystemEntry } from '../types/catalog';
import { copyToClipboard, downloadTextFile, useCatalog } from '../lib/catalog';
import { StatusBadge } from '../components/cards/StatusBadge';
import {
  CatalogErrorState,
  CatalogLoadingState,
  EmptyResultsState,
} from '../components/layout/CatalogStates';
import { SectionHeader } from '../components/layout/SectionHeader';

function buildCssVariables(system: DesignSystemEntry): string {
  const lines: string[] = [`:root {`, `  /* ${system.name} (${system.id}) */`];
  for (const [k, v] of Object.entries(system.tokens.colors)) {
    lines.push(`  --color-${k.replace(/[^a-zA-Z0-9_-]/g, '-')}: ${v};`);
  }
  for (const [k, v] of Object.entries(system.tokens.spacing)) {
    lines.push(`  --space-${k.replace(/[^a-zA-Z0-9_-]/g, '-')}: ${v};`);
  }
  for (const [k, v] of Object.entries(system.tokens.radii)) {
    lines.push(`  --radius-${k.replace(/[^a-zA-Z0-9_-]/g, '-')}: ${v};`);
  }
  for (const [k, v] of Object.entries(system.tokens.shadows)) {
    lines.push(`  --shadow-${k.replace(/[^a-zA-Z0-9_-]/g, '-')}: ${v};`);
  }
  for (const [k, v] of Object.entries(system.tokens.borders)) {
    lines.push(`  --border-${k.replace(/[^a-zA-Z0-9_-]/g, '-')}: ${v};`);
  }
  for (const [k, v] of Object.entries(system.tokens.motion)) {
    lines.push(`  --motion-${k.replace(/[^a-zA-Z0-9_-]/g, '-')}: ${v};`);
  }
  lines.push(`}`);
  return lines.join('\n');
}

function buildTailwindConfigSnippet(system: DesignSystemEntry): string {
  return JSON.stringify(
    {
      theme: {
        extend: {
          colors: system.tokens.colors,
          fontFamily: system.tokens.typography,
          spacing: system.tokens.spacing,
          borderRadius: system.tokens.radii,
          boxShadow: system.tokens.shadows,
          screens: system.tokens.breakpoints,
        },
      },
    },
    null,
    2,
  );
}

export function DesignSystemsPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string>(() => searchParams.get('system') ?? '');
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredSystems = useMemo(() => {
    if (!catalog) return [];
    const q = query.trim().toLowerCase();
    if (!q) return catalog.designSystems;
    return catalog.designSystems.filter((sys) =>
      [sys.id, sys.name, sys.description, sys.source, ...sys.fontStack]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [catalog, query]);

  useEffect(() => {
    const paramId = searchParams.get('system');
    if (paramId) setSelectedId(paramId);
  }, [searchParams]);

  const activeSystem = useMemo(() => {
    if (filteredSystems.length === 0) return null;
    return (
      filteredSystems.find((sys) => sys.id === selectedId) ?? filteredSystems[0]
    );
  }, [filteredSystems, selectedId]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
    }
  };

  if (loading) return <CatalogLoadingState label="Loading Design Systems & Tokens…" />;
  if (error || !catalog) {
    return (
      <CatalogErrorState error={error ?? 'Catalog unavailable.'} onRetry={reload} />
    );
  }

  return (
    <div className="space-y-8 pb-8">
      <SectionHeader
        eyebrow="Design Systems & Token Registry"
        title="Design Systems &"
        accentWord="Tokens"
        description="Structured token specifications covering color palettes, typography scales, spacing, shadows, borders, motion discipline, component breakpoints, and WCAG 2.2 AA accessibility rules with instant CSS/Tailwind/JSON export."
        stats={[
          { label: 'Systems', value: catalog.designSystems.length },
          { label: 'Token Domains', value: 9 },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-3 lg:col-span-4">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter design systems…"
            aria-label="Filter design systems"
            className="w-full rounded-lg border border-[#262a34] bg-[#111318] px-3 py-2 text-sm text-[#f4f1eb] placeholder-[#6b7282] focus:border-[#93c5fd] focus:outline-none"
          />

          <div className="max-h-[68vh] space-y-2 overflow-y-auto pr-1">
            {filteredSystems.map((sys) => {
              const isSelected = activeSystem?.id === sys.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(sys.id);
                    setSearchParams({ system: sys.id });
                  }}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-[#93c5fd]/60 bg-[#171a21]'
                      : 'border-[#262a34] bg-[#111318] hover:border-[#373d4c]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#f4f1eb]">{sys.name}</span>
                    <StatusBadge status={sys.status} compact />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[#9ca3b3]">{sys.description}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {sys.previewColors.slice(0, 5).map((hex, idx) => (
                        <span
                          key={`${hex}-${idx}`}
                          className="h-3.5 w-3.5 rounded-full border border-white/15"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-[#6b7282]">{sys.license}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-8">
          {!activeSystem ? (
            <EmptyResultsState
              title="No matching design system"
              onReset={() => setQuery('')}
            />
          ) : (
            <div className="space-y-6 rounded-2xl border border-[#262a34] bg-[#111318] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#262a34] pb-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={activeSystem.status} />
                    <span className="rounded border border-[#262a34] bg-[#090a0d] px-2 py-0.5 font-mono text-[11px] text-[#9ca3b3]">
                      {activeSystem.license}
                    </span>
                    <span className="font-mono text-[11px] text-[#6b7282]">
                      Source: {activeSystem.source}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold text-[#f4f1eb]">
                    {activeSystem.name}
                  </h2>
                  <p className="max-w-2xl text-sm text-[#9ca3b3]">{activeSystem.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('css', buildCssVariables(activeSystem))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#373d4c] bg-[#171a21] px-3 py-1.5 font-mono text-xs text-[#dce6fe] hover:border-[#93c5fd]/60"
                  >
                    {copiedKey === 'css' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    Copy CSS Vars
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('tw', buildTailwindConfigSnippet(activeSystem))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#090a0d] px-3 py-1.5 font-mono text-xs text-[#d4d8e2] hover:border-[#373d4c]"
                  >
                    {copiedKey === 'tw' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Palette className="h-3.5 w-3.5 text-[#93c5fd]" />
                    )}
                    Copy Tailwind Extend
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `${activeSystem.id}.tokens.json`,
                        JSON.stringify(activeSystem.tokens, null, 2),
                        'application/json',
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#090a0d] px-3 py-1.5 font-mono text-xs text-[#d4d8e2] hover:border-[#373d4c]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    JSON
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `${activeSystem.id}.tokens.css`,
                        buildCssVariables(activeSystem),
                        'text/css',
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#090a0d] px-3 py-1.5 font-mono text-xs text-[#d4d8e2] hover:border-[#373d4c]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    CSS
                  </button>
                </div>
              </div>

              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#93c5fd]">
                  Color Palette (click to copy)
                </h3>
                <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                  {Object.entries(activeSystem.tokens.colors).map(([name, value]) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => handleCopy(`color:${name}`, value)}
                      className="flex items-center gap-3 rounded-lg border border-[#262a34] bg-[#090a0d] p-2.5 text-left transition hover:border-[#93c5fd]/50"
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-md border border-white/15"
                        style={{ backgroundColor: value }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-mono text-xs text-[#f4f1eb]">{name}</div>
                        <div className="truncate font-mono text-[11px] text-[#9ca3b3]">
                          {copiedKey === `color:${name}` ? 'Copied!' : value}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <div className="grid gap-4 md:grid-cols-2">
                <TokenGroupCard
                  title="Typography Scale"
                  entries={activeSystem.tokens.typography}
                />
                <TokenGroupCard
                  title="Spacing Tokens"
                  entries={activeSystem.tokens.spacing}
                />
                <TokenGroupCard title="Radii" entries={activeSystem.tokens.radii} />
                <TokenGroupCard title="Shadows" entries={activeSystem.tokens.shadows} />
                <TokenGroupCard title="Borders" entries={activeSystem.tokens.borders} />
                <TokenGroupCard title="Motion Rules" entries={activeSystem.tokens.motion} />
                <TokenGroupCard
                  title="Responsive Breakpoints"
                  entries={activeSystem.tokens.breakpoints}
                />

                <div className="rounded-xl border border-[#262a34] bg-[#090a0d] p-4">
                  <div className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Accessibility Standards
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#d4d8e2]">
                    {activeSystem.tokens.accessibility.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {activeSystem.documentationMarkdown && (
                <details className="rounded-xl border border-[#262a34] bg-[#090a0d] p-4">
                  <summary className="cursor-pointer font-mono text-xs text-[#dce6fe]">
                    View System Specification Markdown
                  </summary>
                  <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#9ca3b3]">
                    {activeSystem.documentationMarkdown}
                  </pre>
                </details>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TokenGroupCard({
  title,
  entries,
}: {
  title: string;
  entries: Record<string, string>;
}) {
  const items = Object.entries(entries);
  return (
    <div className="rounded-xl border border-[#262a34] bg-[#090a0d] p-4">
      <h3 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#93c5fd]">
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="font-mono text-xs text-[#6b7282]">No tokens defined.</p>
      ) : (
        <dl className="space-y-1.5">
          {items.map(([k, v]) => (
            <div
              key={k}
              className="flex items-baseline justify-between gap-3 border-b border-[#161922] pb-1 text-xs last:border-0"
            >
              <dt className="font-mono text-[#9ca3b3]">{k}</dt>
              <dd className="truncate font-mono text-[#f4f1eb]" title={v}>
                {v}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
