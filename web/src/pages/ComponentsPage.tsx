import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  COMPONENT_CATEGORIES,
  filterResources,
  useCatalog,
} from '../lib/catalog';
import type { CommercialUse, ResourceStatus } from '../types/catalog';
import { FilterBar, type SortOption } from '../components/cards/FilterBar';
import { ResourceCard } from '../components/cards/ResourceCard';
import {
  CatalogErrorState,
  CatalogLoadingState,
  EmptyResultsState,
} from '../components/layout/CatalogStates';
import { SectionHeader } from '../components/layout/SectionHeader';

const PAGE_BATCH_SIZE = 24;

export function ComponentsPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [category, setCategory] = useState(() => searchParams.get('category') ?? 'all');
  const [framework, setFramework] = useState(() => searchParams.get('framework') ?? 'all');
  const [source, setSource] = useState(() => searchParams.get('source') ?? 'all');
  const [status, setStatus] = useState<ResourceStatus | 'all'>(
    () => (searchParams.get('status') as ResourceStatus | 'all') ?? 'all',
  );
  const [commercialUse, setCommercialUse] = useState<CommercialUse | 'all'>('all');
  const [liveOnly, setLiveOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQuery = searchParams.get('q');
    const paramStatus = searchParams.get('status');
    const paramSource = searchParams.get('source');
    if (paramCat !== null) setCategory(paramCat);
    if (paramQuery !== null) setQuery(paramQuery);
    if (paramStatus !== null) setStatus(paramStatus as ResourceStatus);
    if (paramSource !== null) setSource(paramSource);
  }, [searchParams]);

  const availableFrameworks = useMemo(() => {
    if (!catalog) return [];
    const set = new Set<string>();
    for (const r of catalog.resources) {
      for (const fw of r.frameworks) set.add(fw);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [catalog]);

  const availableSources = useMemo(() => {
    if (!catalog) return [];
    const set = new Set<string>();
    for (const r of catalog.resources) {
      if (r.source) set.add(r.source);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [catalog]);

  const extraCategories = useMemo(() => {
    if (!catalog) return [];
    const core = new Set(COMPONENT_CATEGORIES.map((c) => c.toLowerCase()));
    const extras = new Set<string>();
    for (const r of catalog.resources) {
      if (r.category && !core.has(r.category.toLowerCase())) {
        extras.add(r.category);
      }
    }
    return Array.from(extras).sort((a, b) => a.localeCompare(b));
  }, [catalog]);

  const filtered = useMemo(() => {
    if (!catalog) return [];
    return filterResources(catalog.resources, {
      query,
      category,
      framework,
      source,
      status,
      commercialUse,
      liveOnly,
      sort,
    });
  }, [catalog, query, category, framework, source, status, commercialUse, liveOnly, sort]);

  useEffect(() => {
    setVisibleLimit(PAGE_BATCH_SIZE);
  }, [query, category, framework, source, status, commercialUse, liveOnly, sort]);

  const handleReset = () => {
    setQuery('');
    setCategory('all');
    setFramework('all');
    setSource('all');
    setStatus('all');
    setCommercialUse('all');
    setLiveOnly(false);
    setSort('featured');
    setSearchParams({});
  };

  if (loading) return <CatalogLoadingState label="Loading component index…" />;
  if (error || !catalog) {
    return (
      <CatalogErrorState error={error ?? 'Catalog unavailable.'} onRetry={reload} />
    );
  }

  const liveCount = catalog.resources.filter((r) => r.hasLivePreview).length;
  const visibleItems = filtered.slice(0, visibleLimit);

  return (
    <div className="space-y-8 pb-8">
      <SectionHeader
        eyebrow="Component Registry"
        title="Components"
        accentWord="Directory"
        description="Browse all 12 core UI & animation categories alongside curated reference studies. External Commons Clause repositories are explicitly labeled REFERENCE · Link-Only with zero redistributed code."
        stats={[
          { label: 'Total Indexed', value: catalog.resources.length },
          { label: 'Live Playgrounds', value: liveCount },
          { label: 'Categories', value: COMPONENT_CATEGORIES.length },
        ]}
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        categories={COMPONENT_CATEGORIES}
        selectedCategory={category}
        onCategoryChange={(next) => {
          setCategory(next);
          if (next === 'all') {
            searchParams.delete('category');
            setSearchParams(searchParams);
          } else {
            setSearchParams({ category: next });
          }
        }}
        frameworks={availableFrameworks}
        selectedFramework={framework}
        onFrameworkChange={setFramework}
        sources={availableSources}
        selectedSource={source}
        onSourceChange={setSource}
        selectedStatus={status}
        onStatusChange={setStatus}
        selectedCommercialUse={commercialUse}
        onCommercialUseChange={setCommercialUse}
        liveOnly={liveOnly}
        onLiveOnlyChange={setLiveOnly}
        sort={sort}
        onSortChange={setSort}
        totalCount={catalog.resources.length}
        filteredCount={filtered.length}
        onReset={handleReset}
      />

      {extraCategories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9ca3b3]">
          <span className="font-mono text-[11px] text-[#6b7282]">Reference Domains:</span>
          <select
            aria-label="Filter by reference domain category"
            value={
              extraCategories.some((c) => c.toLowerCase() === category.toLowerCase())
                ? category
                : 'all'
            }
            onChange={(e) => {
              const next = e.target.value;
              setCategory(next);
              if (next === 'all') {
                searchParams.delete('category');
                setSearchParams(searchParams);
              } else {
                setSearchParams({ category: next });
              }
            }}
            className="rounded-lg border border-[#262a34] bg-[#111318] px-2.5 py-1.5 font-mono text-xs text-[#f4f1eb]"
          >
            <option value="all">All Reference Categories ({extraCategories.length})</option>
            {extraCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <EmptyResultsState onReset={handleReset} />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>

          {filtered.length > visibleLimit && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + PAGE_BATCH_SIZE)}
                className="rounded-lg border border-[#373d4c] bg-[#111318] px-5 py-2.5 font-mono text-xs text-[#dce6fe] transition hover:border-[#93c5fd]/60 hover:bg-[#171a21]"
              >
                Load more ({filtered.length - visibleLimit} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filtered.length)}
                className="rounded-lg border border-[#262a34] bg-transparent px-4 py-2.5 font-mono text-xs text-[#9ca3b3] hover:text-[#f4f1eb]"
              >
                Show all {filtered.length}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
