import { useMemo, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import {
  BACKGROUND_SUBCATEGORIES,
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

const SUBCATEGORY_TERMS: Record<string, string[]> = {
  Gradients: ['gradient', 'aurora', 'mesh'],
  Particles: ['particle', 'constellation', 'swarm'],
  'Shader effects': ['shader', 'fragment', 'noise', 'aurora'],
  WebGL: ['webgl'],
  WebGPU: ['webgpu'],
  GLSL: ['glsl'],
  Canvas: ['canvas', 'ascii', 'neural', 'grid'],
  'Interactive backgrounds': ['interactive', 'pointer', 'cursor', 'background'],
  'Generative graphics': ['generative', 'ascii', 'neural', 'procedural', 'portal'],
  '3D effects': ['3d', 'orbit', 'perspective', 'portal'],
};

const BACKGROUND_KEYWORDS = [
  'gradient',
  'particle',
  'shader',
  'webgl',
  'webgpu',
  'glsl',
  'canvas',
  'background',
  'generative',
  '3d',
  'ascii',
  'neural',
  'portal',
  'noise',
];

export function BackgroundsPage() {
  const { catalog, loading, error, reload } = useCatalog();
  const [query, setQuery] = useState('');
  const [subcategory, setSubcategory] = useState('all');
  const [framework, setFramework] = useState('all');
  const [source, setSource] = useState('all');
  const [status, setStatus] = useState<ResourceStatus | 'all'>('all');
  const [commercialUse, setCommercialUse] = useState<CommercialUse | 'all'>('all');
  const [liveOnly, setLiveOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');

  const backgroundPool = useMemo(() => {
    if (!catalog) return [];
    return catalog.resources.filter((res) => {
      if (
        res.section === 'backgrounds' ||
        res.sections.includes('backgrounds') ||
        res.category.toLowerCase() === 'backgrounds' ||
        res.category.toLowerCase() === 'visual effects' ||
        res.category.toLowerCase() === '3d and canvas' ||
        res.previewType === 'shader-canvas'
      ) {
        return true;
      }
      const hay = `${res.category} ${res.tags.join(' ')} ${res.name}`.toLowerCase();
      return BACKGROUND_KEYWORDS.some((kw) => hay.includes(kw));
    });
  }, [catalog]);

  const availableFrameworks = useMemo(() => {
    const set = new Set<string>();
    for (const r of backgroundPool) {
      for (const fw of r.frameworks) set.add(fw);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [backgroundPool]);

  const availableSources = useMemo(() => {
    const set = new Set<string>();
    for (const r of backgroundPool) {
      if (r.source) set.add(r.source);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [backgroundPool]);

  const filtered = useMemo(() => {
    const base = filterResources(backgroundPool, {
      query,
      framework,
      source,
      status,
      commercialUse,
      liveOnly,
      sort,
    });

    if (subcategory === 'all') return base;
    const terms = SUBCATEGORY_TERMS[subcategory] ?? [subcategory.toLowerCase()];
    return base.filter((item) => {
      const hay = [
        item.name,
        item.shortDescription,
        item.description,
        item.category,
        ...item.tags,
        ...item.frameworks,
      ]
        .join(' ')
        .toLowerCase();
      return terms.some((t) => hay.includes(t));
    });
  }, [backgroundPool, query, subcategory, framework, status, commercialUse, liveOnly, sort]);

  const handleReset = () => {
    setQuery('');
    setSubcategory('all');
    setFramework('all');
    setSource('all');
    setStatus('all');
    setCommercialUse('all');
    setLiveOnly(false);
    setSort('featured');
  };

  if (loading) return <CatalogLoadingState label="Initializing Backgrounds & Effects Lab…" />;
  if (error || !catalog) {
    return (
      <CatalogErrorState error={error ?? 'Catalog unavailable.'} onRetry={reload} />
    );
  }

  const liveCanvasCount = backgroundPool.filter((r) => r.hasLivePreview).length;

  return (
    <div className="space-y-8 pb-8">
      <SectionHeader
        eyebrow="Backgrounds & Effects Lab"
        title="Canvas, Shaders &"
        accentWord="Motion"
        description="Explore interactive WebGL, Canvas 2D, generative ASCII/neural fields, particle systems, and atmospheric gradients. GWD Originals run live in the browser with reduced-motion fallbacks."
        stats={[
          { label: 'Effects Indexed', value: backgroundPool.length },
          { label: 'Live Interactive', value: liveCanvasCount },
          { label: 'Lab Disciplines', value: BACKGROUND_SUBCATEGORIES.length },
        ]}
      />

      <div className="flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/5 p-4 text-xs text-amber-100/90">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <div>
          <strong className="font-semibold text-amber-200">Shader &amp; Canvas Provenance:</strong>{' '}
          All interactive effects authored under <code className="font-mono">GWD_ORIGINAL</code>{' '}
          use clean original Canvas 2D / WebGL / CSS code. External shader repositories (e.g.,
          Canvas UI, OpenShaders) are cataloged strictly as{' '}
          <strong className="text-rose-200">REFERENCE · Link-Only</strong>.
        </div>
      </div>

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search shaders, gradients, particles, WebGL, WebGPU, GLSL, canvas…"
        categories={BACKGROUND_SUBCATEGORIES}
        selectedCategory={subcategory}
        onCategoryChange={setSubcategory}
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
        totalCount={backgroundPool.length}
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
