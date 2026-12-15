import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bot,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import {
  copyToClipboard,
  downloadTextFile,
  isOriginalResource,
  useCatalog,
} from '../lib/catalog';
import { StatusBadge } from '../components/cards/StatusBadge';
import { CatalogErrorState, CatalogLoadingState } from '../components/layout/CatalogStates';
import { SectionHeader } from '../components/layout/SectionHeader';

const MCP_TOOLS = [
  {
    name: 'search_components',
    desc: 'Search catalog components by query, category, framework, status, or license clearance.',
  },
  {
    name: 'get_component',
    desc: 'Fetch structured component metadata, props schema, accessibility notes, and controls.',
  },
  {
    name: 'get_component_code',
    desc: 'Retrieve verified GWD code variants (enforces license firewall; blocks restricted references).',
  },
  {
    name: 'get_component_prompt',
    desc: 'Get the 12-point structured AI implementation prompt for clean-room generation.',
  },
  {
    name: 'get_installation_instructions',
    desc: 'Return package requirements, imports, configuration, and usage snippet.',
  },
  {
    name: 'search_design_patterns',
    desc: 'Query CC0 design-prompts, page-types, craft rulebooks, and UI composition recipes.',
  },
  {
    name: 'get_design_system',
    desc: 'Load full color, typography, spacing, shadow, motion, and WCAG token definitions.',
  },
  {
    name: 'get_related_components',
    desc: 'Resolve complementary blocks, effects, and primitives around a target resource.',
  },
] as const;

export function AiDesignPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [searchParams] = useSearchParams();
  const [recipeCategory, setRecipeCategory] = useState('all');
  const [recipeQuery, setRecipeQuery] = useState('');
  const [selectedResourceId, setSelectedResourceId] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const recipeCategories = useMemo(() => {
    if (!catalog) return [];
    const set = new Set(catalog.aiRecipes.map((r) => r.category));
    return Array.from(set);
  }, [catalog]);

  const filteredRecipes = useMemo(() => {
    if (!catalog) return [];
    const q = recipeQuery.trim().toLowerCase();
    return catalog.aiRecipes.filter((rec) => {
      if (recipeCategory !== 'all' && rec.category !== recipeCategory) return false;
      if (!q) return true;
      return [rec.title, rec.summary, rec.prompt, rec.category, ...rec.tags, ...rec.frameworks]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [catalog, recipeCategory, recipeQuery]);

  const selectableResources = useMemo(() => {
    if (!catalog) return [];
    return [...catalog.resources]
      .sort((a, b) => Number(isOriginalResource(b)) - Number(isOriginalResource(a)))
      .slice(0, 60);
  }, [catalog]);

  useEffect(() => {
    if (!selectedResourceId && selectableResources.length > 0) {
      setSelectedResourceId(selectableResources[0].id);
    }
  }, [selectableResources, selectedResourceId]);

  useEffect(() => {
    const paramRecipe = searchParams.get('recipe');
    if (paramRecipe && catalog) {
      const match = catalog.aiRecipes.find((r) => r.id === paramRecipe);
      if (match) {
        setRecipeQuery(match.title);
      }
    }
  }, [searchParams, catalog]);

  const activeResource = useMemo(() => {
    if (!catalog) return null;
    return (
      catalog.resources.find((r) => r.id === selectedResourceId) ??
      selectableResources[0] ??
      null
    );
  }, [catalog, selectedResourceId, selectableResources]);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  if (loading) return <CatalogLoadingState label="Loading AI Design Engine…" />;
  if (error || !catalog) {
    return (
      <CatalogErrorState error={error ?? 'Catalog unavailable.'} onRetry={reload} />
    );
  }

  const cc0PromptCount = catalog.resources.filter((r) =>
    r.license.toLowerCase().includes('cc0'),
  ).length;

  return (
    <div className="space-y-12 pb-8">
      <SectionHeader
        eyebrow="AI Design Engine"
        title="Prompts, Contexts &"
        accentWord="MCP Spec"
        description="Machine-readable component contexts, CC0 design prompts, framework implementation instructions, agent workflows, and direct LLM index endpoints built for deterministic code generation."
        stats={[
          { label: 'AI Recipes', value: catalog.aiRecipes.length },
          { label: 'CC0 Specs', value: cc0PromptCount },
          { label: 'MCP Tools', value: MCP_TOOLS.length },
        ]}
        actions={
          <>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#93c5fd]/40 bg-[#93c5fd]/10 px-3.5 py-2 font-mono text-xs text-[#dce6fe] hover:bg-[#93c5fd]/20"
            >
              <Bot className="h-3.5 w-3.5" />
              /llms.txt
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="/llms-full.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3.5 py-2 font-mono text-xs text-[#f4f1eb] hover:border-[#373d4c]"
            >
              /llms-full.txt
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="/data/catalog.json"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-3.5 py-2 font-mono text-xs text-[#9ca3b3] hover:text-[#f4f1eb]"
            >
              /data/catalog.json
              <ExternalLink className="h-3 w-3" />
            </a>
          </>
        }
      />

      <section className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-[#262a34] bg-[#111318] p-6 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#93c5fd]">
            <Terminal className="h-4 w-4" />
            MCP Server Tool Contract (`mcp/`)
          </div>
          <p className="text-xs leading-relaxed text-[#9ca3b3]">
            Connect any MCP-compatible coding agent directly to GWD-Design&apos;s local catalog
            server. License-gate enforcement ensures <code className="font-mono">get_component_code</code>{' '}
            only returns cleared GWD implementations and refuses redistribution of Commons Clause
            references.
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {MCP_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] p-3"
              >
                <div className="font-mono text-xs font-medium text-[#dce6fe]">{tool.name}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#9ca3b3]">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#262a34] bg-[#111318] p-6 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
            <Workflow className="h-4 w-4" />
            Recommended Agent Design Pipeline
          </div>
          <ol className="space-y-3 text-xs text-[#d4d8e2]">
            <li className="rounded-lg border border-[#222630] bg-[#090a0d] p-3">
              <strong className="font-mono text-[#dce6fe]">1. Index Discovery</strong>
              <p className="mt-1 text-[#9ca3b3]">
                Read <code className="font-mono">/llms.txt</code> or call{' '}
                <code className="font-mono">search_components</code> +{' '}
                <code className="font-mono">get_design_system</code> to lock palette, typography,
                and layout tokens first.
              </p>
            </li>
            <li className="rounded-lg border border-[#222630] bg-[#090a0d] p-3">
              <strong className="font-mono text-[#dce6fe]">2. License Verification</strong>
              <p className="mt-1 text-[#9ca3b3]">
                Verify <code className="font-mono">commercialUse === &quot;cleared&quot;</code> for
                reusable GWD code. Treat <code className="font-mono">REFERENCE · Link-Only</code>{' '}
                entries strictly as inspiration.
              </p>
            </li>
            <li className="rounded-lg border border-[#222630] bg-[#090a0d] p-3">
              <strong className="font-mono text-[#dce6fe]">3. Context &amp; Quality Gates</strong>
              <p className="mt-1 text-[#9ca3b3]">
                Verify <code className="font-mono">prefers-reduced-motion</code>, keyboard focus,
                and responsive layout at 375px / 768px / 1440px per{' '}
                <code className="font-mono">docs/QUALITY.md</code>.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#f4f1eb]">
              Generation Recipes &amp; Framework Guides
            </h2>
            <p className="text-xs text-[#9ca3b3]">
              Ready-to-copy prompts, design system templates, and React/TS, Vue, SolidJS, and
              Tailwind guidelines.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              type="search"
              value={recipeQuery}
              onChange={(e) => setRecipeQuery(e.target.value)}
              placeholder="Filter AI recipes…"
              aria-label="Filter AI recipes"
              className="rounded-lg border border-[#262a34] bg-[#111318] px-3 py-1.5 text-xs text-[#f4f1eb] placeholder-[#6b7282] focus:border-[#93c5fd] focus:outline-none"
            />
            <select
              aria-label="Filter AI recipes by category"
              value={recipeCategory}
              onChange={(e) => setRecipeCategory(e.target.value)}
              className="rounded-lg border border-[#262a34] bg-[#111318] px-2.5 py-1.5 font-mono text-xs text-[#f4f1eb]"
            >
              <option value="all">All Categories</option>
              {recipeCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredRecipes.map((recipe) => (
            <article
              key={recipe.id}
              className="flex flex-col justify-between rounded-xl border border-[#262a34] bg-[#111318] p-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-[#262a34] bg-[#090a0d] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#93c5fd]">
                    {recipe.category}
                  </span>
                  <span className="font-mono text-[10px] text-[#6b7282]">
                    {recipe.license} · {recipe.source}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#f4f1eb]">{recipe.title}</h3>
                <p className="text-xs text-[#9ca3b3]">{recipe.summary}</p>

                <pre className="max-h-40 overflow-auto whitespace-pre-wrap rounded-lg border border-[#222630] bg-[#090a0d] p-3 font-mono text-[11px] leading-relaxed text-[#d4d8e2]">
                  {recipe.prompt}
                </pre>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#222630] pt-3">
                <div className="flex flex-wrap gap-1">
                  {recipe.frameworks.map((fw) => (
                    <span
                      key={fw}
                      className="rounded border border-[#262a34] bg-[#171a21] px-1.5 py-0.5 font-mono text-[10px] text-[#9ca3b3]"
                    >
                      {fw}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(`rec:${recipe.id}`, recipe.prompt)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#373d4c] bg-[#171a21] px-3 py-1.5 font-mono text-xs text-[#dce6fe] hover:border-[#93c5fd]/60"
                >
                  {copiedId === `rec:${recipe.id}` ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied Prompt
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Prompt
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeResource && (
        <section className="space-y-4 rounded-2xl border border-[#262a34] bg-[#111318] p-6">
          <div className="flex flex-col gap-4 border-b border-[#262a34] pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#93c5fd]">
                <FileCode2 className="h-4 w-4" />
                Live Component AI Context Previewer
              </div>
              <p className="mt-1 text-xs text-[#9ca3b3]">
                Inspect structured <code className="font-mono">aiContext</code> JSON and AI
                implementation instructions generated per component.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Select component for AI context preview"
                value={activeResource.id}
                onChange={(e) => setSelectedResourceId(e.target.value)}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] px-3 py-2 font-mono text-xs text-[#f4f1eb]"
              >
                {selectableResources.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.id})
                  </option>
                ))}
              </select>

              <Link
                to={`/components/${encodeURIComponent(activeResource.slug || activeResource.id)}`}
                className="rounded-lg border border-[#373d4c] bg-[#171a21] px-3 py-2 font-mono text-xs text-[#dce6fe] hover:border-[#93c5fd]/60"
              >
                Open Detail Page →
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusBadge
              status={activeResource.status}
              commercialUse={activeResource.commercialUse}
              hasLivePreview={activeResource.hasLivePreview}
            />
            <div className="flex flex-wrap gap-2">
              <a
                href={`/data/components/${encodeURIComponent(activeResource.id)}.json`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-[#262a34] bg-[#090a0d] px-2.5 py-1 font-mono text-[11px] text-[#9ca3b3] hover:text-[#dce6fe]"
              >
                /data/components/{activeResource.id}.json
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={`/data/components/${encodeURIComponent(activeResource.id)}.md`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-[#262a34] bg-[#090a0d] px-2.5 py-1 font-mono text-[11px] text-[#9ca3b3] hover:text-[#dce6fe]"
              >
                /data/components/{activeResource.id}.md
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#dce6fe]">AI Implementation Prompt</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('ctx:prompt', activeResource.aiPrompt || activeResource.description)
                  }
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#93c5fd] hover:underline"
                >
                  {copiedId === 'ctx:prompt' ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  Copy Prompt
                </button>
              </div>
              <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-[#262a34] bg-[#090a0d] p-4 font-mono text-xs leading-relaxed text-[#d4d8e2]">
                {activeResource.aiPrompt}
              </pre>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Structured aiContext JSON
                </span>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      `${activeResource.id}.context.json`,
                      JSON.stringify(activeResource.aiContext, null, 2),
                      'application/json',
                    )
                  }
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#93c5fd] hover:underline"
                >
                  <Download className="h-3 w-3" />
                  Export JSON
                </button>
              </div>
              <pre className="max-h-72 overflow-auto rounded-xl border border-[#262a34] bg-[#090a0d] p-4 font-mono text-xs leading-relaxed text-[#9ca3b3]">
                {JSON.stringify(activeResource.aiContext, null, 2)}
              </pre>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
