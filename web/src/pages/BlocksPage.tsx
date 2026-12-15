import { useMemo, useState } from 'react';
import { BLOCK_CATEGORIES, filterResources, useCatalog } from '../lib/catalog';
import type { CommercialUse, ResourceStatus } from '../types/catalog';
import { FilterBar, type SortOption } from '../components/cards/FilterBar';
import { ResourceCard } from '../components/cards/ResourceCard';
import {
  CatalogErrorState,
  CatalogLoadingState,
  EmptyResultsState,
} from '../components/layout/CatalogStates';
import { SectionHeader } from '../components/layout/SectionHeader';

const BLOCK_CATEGORY_TERMS: Record<string, string[]> = {
  'Hero sections': ['hero'],
  Features: ['feature', 'bento'],
  Pricing: ['pricing', 'plan', 'tier'],
  Testimonials: ['testimonial', 'quote', 'review'],
  Navigation: ['navigation', 'navbar', 'header', 'dock'],
  Footers: ['footer'],
  Dashboards: ['dashboard', 'telemetry', 'console', 'analytics'],
  'Product showcases': ['showcase', 'product', 'split'],
  'Landing page sections': ['landing', 'hero', 'showcase'],
};

export function BlocksPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [query, setQuery] = useState('');
  const [blockCategory, setBlockCategory] = useState('all');
  const [framework, setFramework] = useState('all');
  const [status, setStatus] = useState<ResourceStatus | 'all'>('all');
  const [commercialUse, setCommercialUse] = useState<CommercialUse | 'all'>('all');
  const [liveOnly, setLiveOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');

  const blockPool = useMemo(() => {
    if (!catalog) return [];
    return catalog.resources.filter((res) => {
      if (
        res.section === 'blocks' ||
        res.sections.includes('blocks') ||
        res.previewType === 'iframe-pilot'
      ) {
        return true;
      }
      const cat = res.category.toLowerCase();
      return (
        cat.includes('hero') ||
        cat.includes('pricing') ||
        cat.includes('dashboard') ||
        cat.includes('landing') ||
        cat.includes('footer') ||
        cat.includes('testimonial') ||
        cat.includes('feature') ||
        cat.includes('showcase')
      );
    });
  }, [catalog]);

  const availableFrameworks = useMemo(() => {
    const set = new Set<string>();
    for (const r of blockPool) {
      for (const fw of r.frameworks) set.add(fw);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [blockPool]);

  const filtered = useMemo(() => {
    const base = filterResources(blockPool, {
      query,
      framework,
      status,
      commercialUse,
      liveOnly,
      sort,
    });
    if (blockCategory === 'all') return base;
    const keywords = BLOCK_CATEGORY_TERMS[blockCategory] ?? [
      blockCategory.toLowerCase().replace(/sections|page/g, '').trim(),
    ];
    return base.filter((item) => {
      const hay = [
        item.category,
        item.name,
        item.shortDescription,
        item.description,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return keywords.some((kw) => hay.includes(kw));
    });
  }, [blockPool, query, blockCategory, framework, status, commercialUse, liveOnly, sort]);

  const handleReset = () => {
    setQuery('');
    setBlockCategory('all');
    setFramework('all');
    setStatus('all');
    setCommercialUse('all');
    setLiveOnly(false);
    setSort('featured');
  };

  if (loading) return <CatalogLoadingState label="Loading page blocks & pilot sandboxes…" />;
  if (error || !catalog) {
    return (
      <CatalogErrorState error={error ?? 'Catalog unavailable.'} onRetry={reload} />
    );
  }

  const liveCount = blockPool.filter((r) => r.hasLivePreview).length;

  return (
    <div className="space-y-8 pb-8">
      <SectionHeader
        eyebrow="Page Blocks & Architecture"
        title="Composable"
        accentWord="Page Blocks"
        description="Production-ready hero sections, pricing matrices, telemetry dashboards, feature grids, navigation bars, and sandboxed HTML pilot prototypes."
        stats={[
          { label: 'Blocks & Pilots', value: blockPool.length },
          { label: 'Interactive Previews', value: liveCount },
          { label: 'Block Patterns', value: BLOCK_CATEGORIES.length },
        ]}
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search hero, features, pricing, dashboard, footer, pilot…"
        categories={BLOCK_CATEGORIES}
        selectedCategory={blockCategory}
        onCategoryChange={setBlockCategory}
        frameworks={availableFrameworks}
        selectedFramework={framework}
        onFrameworkChange={setFramework}
        selectedStatus={status}
        onStatusChange={setStatus}
        selectedCommercialUse={commercialUse}
        onCommercialUseChange={setCommercialUse}
        liveOnly={liveOnly}
        onLiveOnlyChange={setLiveOnly}
        sort={sort}
        onSortChange={setSort}
        totalCount={blockPool.length}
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
    </div>
  );
}
