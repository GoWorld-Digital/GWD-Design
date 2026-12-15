import { useMemo, useState } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import {
  COMPONENT_CATEGORIES,
  filterResources,
  isOriginalResource,
  useCatalog,
} from '../lib/catalog';
import { FilterBar, type SortOption } from '../components/cards/FilterBar';
import { ResourceCard } from '../components/cards/ResourceCard';
import {
  CatalogErrorState,
  CatalogLoadingState,
  EmptyResultsState,
} from '../components/layout/CatalogStates';
import { SectionHeader } from '../components/layout/SectionHeader';

const FLAGSHIP_IDS = new Set([
  'gwd-ascii-stream',
  'gwd-neural-field',
  'gwd-portal',
  'gwd-particle-field',
  'gwd-gradient-motion',
  'gwd-interactive-grid',
]);

export function OriginalsPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState<SortOption>('featured');

  const originalsPool = useMemo(() => {
    if (!catalog) return [];
    // Strictly exclude external references, Commons Clause links, or non-GWD items.
    return catalog.resources.filter(isOriginalResource);
  }, [catalog]);

  const flagships = useMemo(
    () =>
      originalsPool.filter(
        (item) => FLAGSHIP_IDS.has(item.id) || FLAGSHIP_IDS.has(item.slug),
      ),
    [originalsPool],
  );

  const categories = useMemo(() => {
    const present = new Set(originalsPool.map((item) => item.category));
    const ordered = COMPONENT_CATEGORIES.filter((c) => present.has(c));
    for (const c of present) {
      if (!ordered.includes(c as (typeof COMPONENT_CATEGORIES)[number])) {
        ordered.push(c as (typeof COMPONENT_CATEGORIES)[number]);
      }
    }
    return ordered;
  }, [originalsPool]);

  const filtered = useMemo(() => {
    return filterResources(originalsPool, {
      query,
      category,
      originalsOnly: true,
      excludeExternalReferences: true,
      sort,
    });
  }, [originalsPool, query, category, sort]);

  const handleReset = () => {
    setQuery('');
    setCategory('all');
    setSort('featured');
  };

  if (loading) return <CatalogLoadingState label="Loading GWD Originals…" />;
  if (error || !catalog) {
    return (
      <CatalogErrorState error={error ?? 'Catalog unavailable.'} onRetry={reload} />
    );
  }

  return (
    <div className="space-y-12 pb-8">
      <SectionHeader
        eyebrow="GoWorld.Digital Original IP"
        title="GWD"
        accentWord="Originals"
        description="100% original TypeScript, React, Tailwind CSS, and Canvas 2D/WebGL engineering authored by GoWorld.Digital. Zero Commons Clause dependencies, full live playground controls, verified code export, and reduced-motion compliance."
        stats={[
          { label: 'GWD Originals', value: originalsPool.length },
          { label: 'Flagships', value: flagships.length },
          { label: 'Commercial Cleared', value: originalsPool.length },
        ]}
      />

      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-100">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        <div>
          <strong className="font-semibold text-emerald-200">Clean-Room IP Guarantee:</strong>{' '}
          This section strictly excludes all external reference entries and Commons Clause
          repositories. Every item below is built in-house with permissive dependencies and live
          interactive controls.
        </div>
      </div>

      {flagships.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <h2 className="text-xl font-semibold tracking-tight text-[#f4f1eb]">
              Six Flagship GWD Originals
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {flagships.map((item) => (
              <ResourceCard key={item.id} resource={item} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[#f4f1eb]">
            Complete GWD Interactive Suite
          </h2>
          <p className="text-xs text-[#9ca3b3]">
            Filter all GWD-authored UI components, text animations, interactive controls, 3D
            canvases, and composable page blocks.
          </p>
        </div>

        <FilterBar
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder="Search GWD Originals by name, category, or prop tag…"
          categories={categories}
          selectedCategory={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          totalCount={originalsPool.length}
          filteredCount={filtered.length}
          onReset={handleReset}
        />

        {filtered.length === 0 ? (
          <EmptyResultsState onReset={handleReset} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
