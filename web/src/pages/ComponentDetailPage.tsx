import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bot,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  FileText,
  Layers,
  Package,
  SearchX,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  copyToClipboard,
  downloadTextFile,
  findResource,
  getRelatedResources,
  useCatalog,
} from '../lib/catalog';
import type { ResourceSection } from '../types/catalog';
import { ResourceCard } from '../components/cards/ResourceCard';
import { CommercialUseBadge, StatusBadge } from '../components/cards/StatusBadge';
import { CatalogErrorState, CatalogLoadingState } from '../components/layout/CatalogStates';
import {
  AiContextPanel,
  CodePanel,
  ExportActions,
  PlaygroundEngine,
} from '../playground';

type InspectorTab = 'code' | 'installation' | 'ai-instructions' | 'ai-context' | 'documentation';

const SECTION_ROUTE_META: Record<ResourceSection, { label: string; to: string }> = {
  components: { label: 'Components', to: '/components' },
  backgrounds: { label: 'Backgrounds', to: '/backgrounds' },
  blocks: { label: 'Page Blocks', to: '/blocks' },
  'design-systems': { label: 'Design Systems', to: '/design-systems' },
  'ai-design': { label: 'AI Design', to: '/ai-design' },
  originals: { label: 'GWD Originals', to: '/originals' },
};

const INSPECTOR_TABS: ReadonlyArray<{
  id: InspectorTab;
  label: string;
  Icon: typeof Code2;
}> = [
  { id: 'code', label: 'Code', Icon: Code2 },
  { id: 'installation', label: 'Installation', Icon: Terminal },
  { id: 'ai-instructions', label: 'AI Instructions', Icon: Bot },
  { id: 'ai-context', label: 'AI Context (JSON)', Icon: FileJson },
  { id: 'documentation', label: 'Documentation', Icon: FileText },
];

export function ComponentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { catalog, loading, error, reload } = useCatalog();
  const [activeTab, setActiveTab] = useState<InspectorTab>('code');
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  const [copiedInstallField, setCopiedInstallField] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab('code');
    setActiveVariantIndex(0);
    setCopiedInstallField(null);
  }, [id]);

  const resource = useMemo(() => {
    if (!catalog) return undefined;
    return findResource(catalog.resources, id);
  }, [catalog, id]);

  const relatedResources = useMemo(() => {
    if (!catalog || !resource) return [];
    return getRelatedResources(catalog.resources, resource, 6);
  }, [catalog, resource]);

  const handleCopySnippet = async (field: string, value: string) => {
    if (!value) return;
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedInstallField(field);
      window.setTimeout(() => {
        setCopiedInstallField((curr) => (curr === field ? null : curr));
      }, 2000);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <CatalogLoadingState label={`Loading component details for "${id ?? 'resource'}"…`} />
      </div>
    );
  }

  if (error) {
    return <CatalogErrorState error={error} onRetry={reload} />;
  }

  if (!catalog || !resource) {
    return (
      <div
        data-testid="component-not-found"
        className="my-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#2f3545] bg-[#111318] px-6 py-20 text-center"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#373d4c] bg-[#171a21]">
          <SearchX className="h-6 w-6 text-[#9ca3b3]" aria-hidden="true" />
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#93c5fd]">
          404 · Resource Not Found
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#f4f1eb]">
          No component matched &ldquo;{id ?? 'unknown'}&rdquo;
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#9ca3b3]">
          Check the component ID or slug alias, or explore the curated GWD Originals and unified component registry.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/components"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2f3545] bg-[#171a21] px-4 py-2 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/60"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Browse Components
          </Link>
          <Link
            to="/originals"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 font-mono text-xs text-emerald-200 transition hover:bg-emerald-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Explore GWD Originals
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#0b0d12] px-4 py-2 font-mono text-xs text-[#9ca3b3] transition hover:text-[#f4f1eb]"
          >
            Discover Home
          </Link>
        </div>
      </div>
    );
  }

  const sectionMeta = SECTION_ROUTE_META[resource.section] ?? SECTION_ROUTE_META.components;

  return (
    <div data-testid="component-detail-page" className="space-y-8">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#9ca3b3]"
      >
        <Link to="/" className="transition hover:text-[#dce6fe]">
          Discover
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#6b7282]" aria-hidden="true" />
        <Link to={sectionMeta.to} className="transition hover:text-[#dce6fe]">
          {sectionMeta.label}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#6b7282]" aria-hidden="true" />
        <span className="text-[#f4f1eb]" aria-current="page">
          {resource.name}
        </span>
      </nav>

      {/* Header Metadata & Badges */}
      <header className="space-y-5 border-b border-[#262a34] pb-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                status={resource.status}
                commercialUse={resource.commercialUse}
                hasLivePreview={resource.hasLivePreview}
              />
              <CommercialUseBadge commercialUse={resource.commercialUse} />

              <span className="rounded-full border border-[#262a34] bg-[#111318] px-2.5 py-0.5 font-mono text-[11px] text-[#dce6fe]">
                {resource.category}
              </span>

              <span className="rounded-full border border-[#262a34] bg-[#111318] px-2.5 py-0.5 font-mono text-[11px] text-[#9ca3b3]">
                Source: {resource.source}
              </span>

              <span className="rounded-full border border-[#262a34] bg-[#111318] px-2.5 py-0.5 font-mono text-[11px] text-[#9ca3b3]">
                License: {resource.license}
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#f4f1eb] sm:text-4xl">
              {resource.name}
            </h1>

            <p className="text-sm leading-relaxed text-[#b4bac7] sm:text-base">
              {resource.description || resource.shortDescription}
            </p>
          </div>

          {/* Scores & Upstream Link */}
          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
            <div className="flex flex-wrap items-center gap-2">
              {typeof resource.visualScore === 'number' && (
                <span className="rounded-lg border border-[#262a34] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#dce6fe]">
                  Visual Score: <strong>{resource.visualScore.toFixed(1)}</strong>
                </span>
              )}
              {typeof resource.deslopScore === 'number' && (
                <span className="rounded-lg border border-[#262a34] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#9ca3b3]">
                  Deslop: <strong>{resource.deslopScore.toFixed(1)}</strong>
                </span>
              )}
            </div>

            {resource.sourceUrl && (
              <a
                href={resource.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/50"
              >
                Upstream Source
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Frameworks, Dependencies & Tags */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6b7282]">
              Frameworks:
            </span>
            {resource.frameworks.map((fw) => (
              <span
                key={fw}
                className="rounded border border-[#262a34] bg-[#171a21] px-2 py-0.5 font-mono text-[11px] text-[#dce6fe]"
              >
                {fw}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#6b7282]">
              <Package className="h-3 w-3" aria-hidden="true" />
              Dependencies:
            </span>
            {resource.dependencies.length > 0 ? (
              resource.dependencies.map((dep) => (
                <span
                  key={dep}
                  className="rounded border border-[#262a34] bg-[#111318] px-2 py-0.5 font-mono text-[11px] text-[#9ca3b3]"
                >
                  {dep}
                </span>
              ))
            ) : (
              <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                Zero external dependencies
              </span>
            )}
          </div>

          {resource.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6b7282]">
                Tags:
              </span>
              {resource.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/components?q=${encodeURIComponent(tag)}`}
                  className="rounded border border-[#262a34] bg-[#0b0d12] px-2 py-0.5 font-mono text-[11px] text-[#9ca3b3] transition hover:border-[#373d4c] hover:text-[#dce6fe]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Action Toolbar */}
        <div className="rounded-xl border border-[#262a34] bg-[#111318]/90 p-3">
          <ExportActions resource={resource} activeVariantIndex={activeVariantIndex} />
        </div>
      </header>

      {/* Interactive Playground */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#dce6fe]">
            <Layers className="h-4 w-4 text-[#93c5fd]" aria-hidden="true" />
            Interactive Playground
          </h2>
          <span className="font-mono text-[11px] text-[#6b7282]">
            ID: {resource.id} · Preview mode: {resource.previewType}
          </span>
        </div>

        <PlaygroundEngine resource={resource} />
      </div>

      {/* Tabbed Inspector */}
      <section aria-label="Component technical inspector" className="space-y-4">
        <div
          role="tablist"
          aria-label="Component inspection views"
          className="flex flex-wrap gap-1.5 border-b border-[#262a34] pb-3"
        >
          {INSPECTOR_TABS.map(({ id: tabId, label, Icon }) => {
            const active = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tabId)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs transition ${
                  active
                    ? 'border-[#93c5fd]/55 bg-[#171c26] text-[#dce6fe]'
                    : 'border-[#262a34] bg-[#111318] text-[#9ca3b3] hover:border-[#373d4c] hover:text-[#f4f1eb]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel">
          {activeTab === 'code' && (
            <CodePanel
              resource={resource}
              activeVariantIndex={activeVariantIndex}
              onSelectVariant={setActiveVariantIndex}
            />
          )}

          {activeTab === 'installation' && (
            <div
              data-testid="installation-panel"
              className="grid gap-4 lg:grid-cols-2"
            >
              <div className="space-y-4 rounded-xl border border-[#262a34] bg-[#111318] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                    Install Command
                  </h3>
                  {resource.install.command && (
                    <button
                      type="button"
                      onClick={() => handleCopySnippet('command', resource.install.command)}
                      className="inline-flex items-center gap-1 rounded border border-[#262a34] bg-[#171a21] px-2 py-1 font-mono text-[11px] text-[#dce6fe] hover:border-[#93c5fd]/50"
                    >
                      {copiedInstallField === 'command' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                </div>
                <pre className="overflow-x-auto rounded-lg border border-[#262a34] bg-[#090b0f] p-3 font-mono text-xs text-[#dce6fe]">
                  <code>{resource.install.command || 'No CLI command required.'}</code>
                </pre>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                      Imports
                    </h4>
                    {resource.install.imports && (
                      <button
                        type="button"
                        onClick={() => handleCopySnippet('imports', resource.install.imports)}
                        className="inline-flex items-center gap-1 rounded border border-[#262a34] bg-[#171a21] px-2 py-1 font-mono text-[11px] text-[#dce6fe] hover:border-[#93c5fd]/50"
                      >
                        {copiedInstallField === 'imports' ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-[#262a34] bg-[#090b0f] p-3 font-mono text-xs text-[#d4d8e2]">
                    <code>{resource.install.imports || 'No direct import statement.'}</code>
                  </pre>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                    Configuration
                  </h4>
                  <p className="rounded-lg border border-[#262a34] bg-[#090b0f] p-3 text-xs leading-relaxed text-[#b4bac7]">
                    {resource.install.configuration || 'Standard setup with default tokens.'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-[#262a34] bg-[#111318] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                    Usage Example
                  </h3>
                  {resource.install.usage && (
                    <button
                      type="button"
                      onClick={() => handleCopySnippet('usage', resource.install.usage)}
                      className="inline-flex items-center gap-1 rounded border border-[#262a34] bg-[#171a21] px-2 py-1 font-mono text-[11px] text-[#dce6fe] hover:border-[#93c5fd]/50"
                    >
                      {copiedInstallField === 'usage' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                </div>
                <pre className="overflow-x-auto rounded-lg border border-[#262a34] bg-[#090b0f] p-3 font-mono text-xs leading-relaxed text-[#e5e9f0]">
                  <code>{resource.install.usage || 'No usage snippet recorded.'}</code>
                </pre>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                    Dependencies & Framework Requirements
                  </h4>
                  <div className="space-y-2 rounded-lg border border-[#262a34] bg-[#090b0f] p-3 text-xs text-[#b4bac7]">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                        Dependencies:{' '}
                      </span>
                      <span className="font-mono text-[#dce6fe]">
                        {resource.dependencies.length > 0
                          ? resource.dependencies.join(', ')
                          : 'None (pure web/React primitives)'}
                      </span>
                    </div>
                    <ul className="list-disc space-y-1 pl-4 text-xs text-[#9ca3b3]">
                      {(resource.install.requirements.length > 0
                        ? resource.install.requirements
                        : ['Modern browser with ES2022 & CSS custom properties']
                      ).map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai-instructions' && (
            <AiContextPanel resource={resource} mode="instructions" />
          )}

          {activeTab === 'ai-context' && (
            <AiContextPanel resource={resource} mode="context" />
          )}

          {activeTab === 'documentation' && (
            <div data-testid="documentation-panel" className="space-y-4">
              <div className="overflow-hidden rounded-xl border border-[#262a34] bg-[#0d1016]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262a34] bg-[#111318] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#93c5fd]" aria-hidden="true" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                      Markdown Specification & Documentation
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopySnippet('docs', resource.documentationMarkdown)
                      }
                      disabled={!resource.documentationMarkdown}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-xs text-[#dce6fe] hover:border-[#93c5fd]/50 disabled:opacity-45"
                    >
                      {copiedInstallField === 'docs' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Markdown</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          `${resource.id}.md`,
                          resource.documentationMarkdown,
                          'text/markdown;charset=utf-8',
                        )
                      }
                      disabled={!resource.documentationMarkdown}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-xs text-[#dce6fe] hover:border-[#93c5fd]/50 disabled:opacity-45"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download .md</span>
                    </button>
                  </div>
                </div>

                <div className="max-h-[480px] overflow-auto p-4">
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#d4d8e2]">
                    {resource.documentationMarkdown ||
                      'No additional Markdown documentation recorded for this resource.'}
                  </pre>
                </div>
              </div>

              {/* Props & Accessibility Contract Summary */}
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-[#262a34] bg-[#111318] p-4">
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                    Props API ({resource.aiContext.props.length})
                  </h4>
                  {resource.aiContext.props.length === 0 ? (
                    <p className="text-xs text-[#9ca3b3]">
                      No configurable component props documented.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs">
                        <thead className="border-b border-[#262a34] text-[10px] uppercase text-[#6b7282]">
                          <tr>
                            <th className="py-2 pr-3">Prop</th>
                            <th className="py-2 pr-3">Type</th>
                            <th className="py-2 pr-3">Default</th>
                            <th className="py-2">Description</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1f232c]">
                          {resource.aiContext.props.map((prop) => (
                            <tr key={prop.name}>
                              <td className="py-2 pr-3 text-[#dce6fe]">{prop.name}</td>
                              <td className="py-2 pr-3 text-[#93c5fd]">{prop.type}</td>
                              <td className="py-2 pr-3 text-[#9ca3b3]">
                                {String(prop.default)}
                              </td>
                              <td className="py-2 font-sans text-[#b4bac7]">
                                {prop.description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="space-y-3 rounded-xl border border-[#262a34] bg-[#111318] p-4 text-xs">
                  <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Accessibility & Responsive Behaviour
                  </h4>
                  <p className="leading-relaxed text-[#b4bac7]">
                    {resource.aiContext.accessibility.notes}
                  </p>
                  <p className="leading-relaxed text-[#9ca3b3]">
                    <strong className="font-mono text-[#dce6fe]">Responsive: </strong>
                    {resource.aiContext.responsiveBehaviour}
                  </p>
                  {resource.aiContext.limitations.length > 0 && (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                        Known Limitations:
                      </span>
                      <ul className="mt-1 list-disc space-y-1 pl-4 text-[#9ca3b3]">
                        {resource.aiContext.limitations.map((lim) => (
                          <li key={lim}>{lim}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Components Grid */}
      {relatedResources.length > 0 && (
        <section aria-label="Related components" className="space-y-4 border-t border-[#262a34] pt-8">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#f4f1eb]">
                Related Components & Resources
              </h2>
              <p className="text-xs text-[#9ca3b3]">
                Complementary patterns, effects, and primitives matched by category and tags.
              </p>
            </div>
            <Link
              to={sectionMeta.to}
              className="font-mono text-xs text-[#93c5fd] hover:underline"
            >
              View all in {sectionMeta.label}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedResources.map((related) => (
              <ResourceCard key={related.id} resource={related} variant="compact" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ComponentDetailPage;
