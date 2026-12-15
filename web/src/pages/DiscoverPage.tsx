import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  FolderKanban,
  Layers,
  Palette,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  COMPONENT_CATEGORIES,
  filterResources,
  isOriginalResource,
  useCatalog,
} from '../lib/catalog';
import { ResourceCard } from '../components/cards/ResourceCard';
import { CatalogErrorState, CatalogLoadingState } from '../components/layout/CatalogStates';

export function DiscoverPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();

  const metrics = useMemo(() => {
    if (!catalog) return null;
    const resources = catalog.resources;
    const liveCount = resources.filter((r) => r.hasLivePreview).length;
    const originalsCount = resources.filter(isOriginalResource).length;
    return {
      total: resources.length,
      liveCount,
      originalsCount,
      systemsCount: catalog.designSystems.length,
      recipesCount: catalog.aiRecipes.length,
      sourceCounts: {
        'gwd-original': resources.filter((r) => r.source === 'gwd-original').length,
        'react-bits': resources.filter((r) => r.source === 'react-bits').length,
        'canvas-ui': resources.filter((r) => r.source === 'canvas-ui').length,
        'solid-bits': resources.filter((r) => r.source === 'solid-bits').length,
        'vue-bits': resources.filter((r) => r.source === 'vue-bits').length,
        'open-design': resources.filter((r) => r.source === 'open-design').length,
        'design-prompts': resources.filter((r) => r.source === 'design-prompts').length,
      },
    };
  }, [catalog]);

  const sectionsData = useMemo(() => {
    if (!catalog) return null;
    const all = catalog.resources;

    const featured = filterResources(all, { sort: 'featured' })
      .filter((r) => r.featured || r.hasLivePreview)
      .slice(0, 6);

    const newAdditions = filterResources(all, { sort: 'newest' })
      .filter((r) => r.isNew || isOriginalResource(r))
      .slice(0, 6);

    const popular = filterResources(all, { sort: 'popular' }).slice(0, 6);

    const featuredEffects = filterResources(all, {
      section: 'backgrounds',
      sort: 'featured',
    }).slice(0, 6);

    const inspiration = filterResources(all, {
      status: 'REFERENCE',
      sort: 'visual',
    })
      .filter((r) => r.commercialUse !== 'restricted-no-redistribution')
      .slice(0, 6);

    return {
      featured,
      newAdditions,
      popular,
      featuredEffects,
      inspiration,
    };
  }, [catalog]);

  const handleHeroSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = heroSearch.trim();
    navigate(trimmed ? `/components?q=${encodeURIComponent(trimmed)}` : '/components');
  };

  if (loading) return <CatalogLoadingState label="Booting GWD-Design laboratory…" />;
  if (error || !catalog || !metrics || !sectionsData) {
    return (
      <CatalogErrorState
        error={error ?? 'Catalog payload is unavailable.'}
        onRetry={reload}
      />
    );
  }

  return (
    <div className="space-y-16 pb-8">
      <section className="relative overflow-hidden rounded-2xl border border-[#262a34] bg-[#0e1015] px-6 py-10 sm:px-10 sm:py-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#93c5fd]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-emerald-400/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#262a34] bg-[#14171f] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#93c5fd]">
              <Sparkles className="h-3 w-3 text-emerald-400" />
              GoWorld.Digital Design Engineering Platform
            </div>

            <h1 className="text-4xl font-semibold leading-[0.98] tracking-tight text-[#f4f1eb] sm:text-5xl lg:text-6xl">
              Discover. Design.{' '}
              <span className="font-display-serif font-normal italic text-[#dce6fe]">Build.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#9ca3b3] sm:text-base">
              A dark-first creative engineering lab combining original GoWorld.Digital React +
              Canvas components, live interactive playgrounds, curated CC0 design prompts, design
              system token sets, and AI-native MCP specs.
            </p>

            <form
              onSubmit={handleHeroSearchSubmit}
              className="flex max-w-xl flex-col gap-2 sm:flex-row"
            >
              <label className="relative flex-1">
                <span className="sr-only">Search GWD-Design catalog</span>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7282]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search shaders, split-text, hero blocks, tokens, prompts…"
                  className="w-full rounded-xl border border-[#2d323f] bg-[#090a0d] py-3 pl-10 pr-4 text-sm text-[#f4f1eb] placeholder-[#6b7282] focus:border-[#93c5fd] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f4f1eb] px-5 py-3 text-sm font-semibold text-[#090a0d] transition hover:bg-[#dce6fe]"
              >
                Explore Catalog
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <Link
                to="/originals"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-emerald-200 transition hover:bg-emerald-500/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                GWD Originals ({metrics.originalsCount})
              </Link>
              <Link
                to="/backgrounds"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#14171f] px-3.5 py-2 font-mono text-[#dce6fe] transition hover:border-[#373d4c]"
              >
                <Wand2 className="h-3.5 w-3.5 text-[#93c5fd]" />
                Backgrounds &amp; Effects Lab
              </Link>
              <Link
                to="/ai-design"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#14171f] px-3.5 py-2 font-mono text-[#9ca3b3] transition hover:border-[#373d4c] hover:text-[#f4f1eb]"
              >
                <Bot className="h-3.5 w-3.5 text-[#93c5fd]" />
                AI Design &amp; llms.txt
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 lg:col-span-4">
            <div className="rounded-xl border border-[#262a34] bg-[#111318] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                Catalog Resources
              </dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f1eb]">
                {metrics.total}
              </dd>
            </div>
            <div className="rounded-xl border border-[#262a34] bg-[#111318] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                Live Playgrounds
              </dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-[#dce6fe]">
                {metrics.liveCount}
              </dd>
            </div>
            <div className="rounded-xl border border-[#262a34] bg-[#111318] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                Design Systems
              </dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f1eb]">
                {metrics.systemsCount}
              </dd>
            </div>
            <div className="rounded-xl border border-[#262a34] bg-[#111318] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                AI Recipes
              </dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-emerald-300">
                {metrics.recipesCount}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-label="Indexed source ecosystems" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#9ca3b3]">
            Indexed Source Ecosystems
          </h2>
          <Link to="/components" className="font-mono text-xs text-[#93c5fd] hover:underline">
            Filter by source →
          </Link>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: 'gwd-original', label: 'GWD Originals', badge: 'Apache-2.0 + CC · Live', count: metrics.sourceCounts['gwd-original'] },
            { id: 'design-prompts', label: 'Design Prompts', badge: 'CC0-1.0 · Specs & Systems', count: metrics.sourceCounts['design-prompts'] },
            { id: 'open-design', label: 'OpenDesign', badge: 'Apache-2.0 / MIT · Frames & Craft', count: metrics.sourceCounts['open-design'] },
            { id: 'react-bits', label: 'React Bits', badge: 'Link-Only · Commons Clause', count: metrics.sourceCounts['react-bits'] },
            { id: 'canvas-ui', label: 'Canvas UI', badge: 'Link-Only · WebGL2/WebGPU', count: metrics.sourceCounts['canvas-ui'] },
            { id: 'solid-bits', label: 'Solid Bits', badge: 'Link-Only · SolidJS', count: metrics.sourceCounts['solid-bits'] },
            { id: 'vue-bits', label: 'Vue Bits', badge: 'Link-Only · Vue 3', count: metrics.sourceCounts['vue-bits'] },
          ].map((eco) => (
            <Link
              key={eco.id}
              to={`/components?source=${encodeURIComponent(eco.id)}`}
              className="flex items-center justify-between rounded-xl border border-[#262a34] bg-[#111318] px-4 py-3 transition hover:border-[#93c5fd]/50 hover:bg-[#171a21]"
            >
              <div>
                <div className="text-sm font-medium text-[#f4f1eb]">{eco.label}</div>
                <div className="font-mono text-[10px] text-[#9ca3b3]">{eco.badge}</div>
              </div>
              <span className="rounded border border-[#262a34] bg-[#090a0d] px-2 py-0.5 font-mono text-xs text-[#dce6fe]">
                {eco.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by category" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#9ca3b3]">
            12 Core Component Categories
          </h2>
          <Link
            to="/components"
            className="font-mono text-xs text-[#93c5fd] hover:underline"
          >
            View all components →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMPONENT_CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/components?category=${encodeURIComponent(category)}`}
              className="rounded-full border border-[#262a34] bg-[#111318] px-3.5 py-1.5 font-mono text-xs text-[#d4d8e2] transition hover:border-[#93c5fd]/50 hover:bg-[#171a21] hover:text-[#f4f1eb]"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <DiscoverRow
        title="Featured Components"
        subtitle="Flagship interactive GWD Originals and evaluated engineering prototypes."
        linkTo="/originals"
        linkLabel="All GWD Originals"
        items={sectionsData.featured}
      />

      <DiscoverRow
        title="Featured Effects & Backgrounds"
        subtitle="Interactive ASCII streams, neural graphs, portals, particle fields, and motion stages."
        linkTo="/backgrounds"
        linkLabel="Open Effects Lab"
        items={sectionsData.featuredEffects}
      />

      <DiscoverRow
        title="New Additions"
        subtitle="Recently authored interactive components, page blocks, and curated additions."
        linkTo="/components"
        linkLabel="Browse Components"
        items={sectionsData.newAdditions}
      />

      {catalog.collections.length > 0 && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#f4f1eb]">
                Curated Collections
              </h2>
              <p className="text-xs text-[#9ca3b3]">
                Task-oriented bundles pairing GWD Originals, design systems, and reference studies.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {catalog.collections.map((collection) => {
              const firstSlug = collection.resourceIds[0];
              return (
                <div
                  key={collection.id}
                  className="flex flex-col justify-between rounded-xl border border-[#262a34] bg-[#111318] p-5 transition hover:border-[#373d4c]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#93c5fd]">
                        <FolderKanban className="h-3.5 w-3.5" />
                        Collection
                      </span>
                      <span className="font-mono text-[11px] text-[#6b7282]">
                        {collection.resourceIds.length} items
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#f4f1eb]">
                      {collection.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#9ca3b3]">
                      {collection.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#222630] pt-3">
                    <div className="flex flex-wrap gap-1">
                      {collection.resourceIds.slice(0, 3).map((rid) => (
                        <Link
                          key={rid}
                          to={`/components/${encodeURIComponent(rid)}`}
                          className="rounded border border-[#262a34] bg-[#090a0d] px-2 py-0.5 font-mono text-[10px] text-[#d4d8e2] hover:border-[#93c5fd]/40"
                        >
                          {rid}
                        </Link>
                      ))}
                    </div>
                    {firstSlug && (
                      <Link
                        to={`/components/${encodeURIComponent(firstSlug)}`}
                        className="font-mono text-[11px] text-[#dce6fe] hover:underline"
                      >
                        Open →
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <DiscoverRow
        title="Popular Resources"
        subtitle="Highest community demand and production adoption across the registry."
        linkTo="/components"
        linkLabel="Full Registry"
        items={sectionsData.popular}
      />

      <DiscoverRow
        title="Design Inspiration"
        subtitle="CC0 design specifications and visual system studies (reference-only preview media)."
        linkTo="/components?status=REFERENCE"
        linkLabel="All References"
        items={sectionsData.inspiration}
      />

      <section className="grid gap-4 md:grid-cols-2">
        <Link
          to="/design-systems"
          className="group flex items-center justify-between rounded-xl border border-[#262a34] bg-[#111318] p-6 transition hover:border-[#93c5fd]/50"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-300">
              <Palette className="h-4 w-4" />
              Design Systems &amp; Tokens
            </div>
            <h3 className="text-lg font-semibold text-[#f4f1eb]">
              Inspect {metrics.systemsCount} Tokenized Design Systems
            </h3>
            <p className="text-xs text-[#9ca3b3]">
              Colors, typography, spacing, shadows, motion curves, and WCAG accessibility specs.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[#6b7282] transition group-hover:translate-x-1 group-hover:text-[#dce6fe]" />
        </Link>

        <Link
          to="/blocks"
          className="group flex items-center justify-between rounded-xl border border-[#262a34] bg-[#111318] p-6 transition hover:border-[#93c5fd]/50"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#93c5fd]">
              <Layers className="h-4 w-4" />
              Page Blocks &amp; Pilot Sandboxes
            </div>
            <h3 className="text-lg font-semibold text-[#f4f1eb]">
              Production Heroes, Pricing, Dashboards &amp; Pilots
            </h3>
            <p className="text-xs text-[#9ca3b3]">
              Responsive multi-section assemblies with 375 / 768 / 1440px playground inspection.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[#6b7282] transition group-hover:translate-x-1 group-hover:text-[#dce6fe]" />
        </Link>
      </section>
    </div>
  );
}

function DiscoverRow({
  title,
  subtitle,
  linkTo,
  linkLabel,
  items,
}: {
  title: string;
  subtitle: string;
  linkTo: string;
  linkLabel: string;
  items: ReturnType<typeof filterResources>;
}) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[#f4f1eb]">{title}</h2>
          <p className="text-xs text-[#9ca3b3]">{subtitle}</p>
        </div>
        <Link
          to={linkTo}
          className="inline-flex items-center gap-1 font-mono text-xs text-[#93c5fd] hover:underline"
        >
          {linkLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ResourceCard key={item.id} resource={item} />
        ))}
      </div>
    </section>
  );
}
