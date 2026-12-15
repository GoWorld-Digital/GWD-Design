import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { CommercialUse, ResourceStatus } from '../../types/catalog';

export type SortOption = 'featured' | 'popular' | 'visual' | 'name' | 'newest';

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  searchPlaceholder?: string;
  categories?: readonly string[];
  selectedCategory?: string;
  onCategoryChange?: (value: string) => void;
  frameworks?: readonly string[];
  selectedFramework?: string;
  onFrameworkChange?: (value: string) => void;
  sources?: readonly string[];
  selectedSource?: string;
  onSourceChange?: (value: string) => void;
  statuses?: readonly ResourceStatus[];
  selectedStatus?: ResourceStatus | 'all';
  onStatusChange?: (value: ResourceStatus | 'all') => void;
  selectedCommercialUse?: CommercialUse | 'all';
  onCommercialUseChange?: (value: CommercialUse | 'all') => void;
  liveOnly?: boolean;
  onLiveOnlyChange?: (value: boolean) => void;
  sort?: SortOption;
  onSortChange?: (value: SortOption) => void;
  totalCount: number;
  filteredCount: number;
  onReset?: () => void;
}

const DEFAULT_STATUSES: readonly ResourceStatus[] = [
  'GWD_ORIGINAL',
  'PRODUCTION_READY',
  'APPROVED',
  'ADAPTED',
  'EVALUATED',
  'REFERENCE',
  'REQUIRES_REVIEW',
  'DEPRECATED',
];

export function FilterBar({
  query,
  onQueryChange,
  searchPlaceholder = 'Search components, tags, specs, frameworks…',
  categories,
  selectedCategory = 'all',
  onCategoryChange,
  frameworks,
  selectedFramework = 'all',
  onFrameworkChange,
  sources,
  selectedSource = 'all',
  onSourceChange,
  statuses = DEFAULT_STATUSES,
  selectedStatus = 'all',
  onStatusChange,
  selectedCommercialUse = 'all',
  onCommercialUseChange,
  liveOnly = false,
  onLiveOnlyChange,
  sort = 'featured',
  onSortChange,
  totalCount,
  filteredCount,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedFramework !== 'all' ||
    selectedSource !== 'all' ||
    selectedStatus !== 'all' ||
    selectedCommercialUse !== 'all' ||
    liveOnly;

  return (
    <section
      aria-label="Filter and search catalog"
      className="space-y-3 rounded-xl border border-[#262a34] bg-[#111318]/90 p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search catalog</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7282]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-[#262a34] bg-[#090a0d] py-2 pl-9 pr-3 text-sm text-[#f4f1eb] placeholder-[#6b7282] transition focus:border-[#93c5fd] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {frameworks && frameworks.length > 0 && onFrameworkChange && (
            <label className="flex items-center gap-1.5 text-xs text-[#9ca3b3]">
              <span className="sr-only">Framework</span>
              <select
                aria-label="Filter by framework"
                value={selectedFramework}
                onChange={(e) => onFrameworkChange(e.target.value)}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] px-2.5 py-2 font-mono text-xs text-[#f4f1eb] focus:border-[#93c5fd] focus:outline-none"
              >
                <option value="all">All Frameworks</option>
                {frameworks.map((fw) => (
                  <option key={fw} value={fw}>
                    {fw}
                  </option>
                ))}
              </select>
            </label>
          )}

          {sources && sources.length > 0 && onSourceChange && (
            <label className="flex items-center gap-1.5 text-xs text-[#9ca3b3]">
              <span className="sr-only">Repository Source</span>
              <select
                aria-label="Filter by source repository"
                value={selectedSource}
                onChange={(e) => onSourceChange(e.target.value)}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] px-2.5 py-2 font-mono text-xs text-[#f4f1eb] focus:border-[#93c5fd] focus:outline-none"
              >
                <option value="all">All Sources</option>
                {sources.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </label>
          )}

          {onStatusChange && (
            <label className="flex items-center gap-1.5 text-xs text-[#9ca3b3]">
              <span className="sr-only">Status</span>
              <select
                aria-label="Filter by status"
                value={selectedStatus}
                onChange={(e) => onStatusChange(e.target.value as ResourceStatus | 'all')}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] px-2.5 py-2 font-mono text-xs text-[#f4f1eb] focus:border-[#93c5fd] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>
          )}

          {onCommercialUseChange && (
            <label className="flex items-center gap-1.5 text-xs text-[#9ca3b3]">
              <span className="sr-only">License clearance</span>
              <select
                aria-label="Filter by commercial license clearance"
                value={selectedCommercialUse}
                onChange={(e) => onCommercialUseChange(e.target.value as CommercialUse | 'all')}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] px-2.5 py-2 font-mono text-xs text-[#f4f1eb] focus:border-[#93c5fd] focus:outline-none"
              >
                <option value="all">All Licenses</option>
                <option value="cleared">Commercial Cleared</option>
                <option value="attribution-required">CC0 / Attribution</option>
                <option value="restricted-no-redistribution">Link-Only (Restricted)</option>
                <option value="pending-owner-decision">Pending Owner Decision</option>
              </select>
            </label>
          )}

          {onSortChange && (
            <label className="flex items-center gap-1.5 text-xs text-[#9ca3b3]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#6b7282]" aria-hidden="true" />
              <select
                aria-label="Sort resources"
                value={sort}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="rounded-lg border border-[#262a34] bg-[#090a0d] px-2.5 py-2 font-mono text-xs text-[#f4f1eb] focus:border-[#93c5fd] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="popular">Sort: Popular</option>
                <option value="visual">Sort: Visual Score</option>
                <option value="newest">Sort: Newest</option>
                <option value="name">Sort: A → Z</option>
              </select>
            </label>
          )}

          {onLiveOnlyChange && (
            <button
              type="button"
              aria-pressed={liveOnly}
              onClick={() => onLiveOnlyChange(!liveOnly)}
              className={`rounded-lg border px-3 py-2 font-mono text-xs transition ${
                liveOnly
                  ? 'border-[#93c5fd]/60 bg-[#93c5fd]/15 text-[#dce6fe]'
                  : 'border-[#262a34] bg-[#090a0d] text-[#9ca3b3] hover:border-[#373d4c] hover:text-[#f4f1eb]'
              }`}
            >
              Live Interactive Only
            </button>
          )}
        </div>
      </div>

      {categories && categories.length > 0 && onCategoryChange && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#1e222b] pt-3">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
              selectedCategory === 'all'
                ? 'border-[#93c5fd]/60 bg-[#93c5fd]/15 text-[#dce6fe]'
                : 'border-[#262a34] bg-[#090a0d] text-[#9ca3b3] hover:border-[#373d4c] hover:text-[#f4f1eb]'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => {
            const active = selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(active ? 'all' : cat)}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                  active
                    ? 'border-[#93c5fd]/60 bg-[#93c5fd]/15 text-[#dce6fe]'
                    : 'border-[#262a34] bg-[#090a0d] text-[#9ca3b3] hover:border-[#373d4c] hover:text-[#f4f1eb]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9ca3b3]">
        <span className="font-mono text-[11px]">
          Showing <strong className="text-[#f4f1eb]">{filteredCount}</strong> of{' '}
          <strong className="text-[#f4f1eb]">{totalCount}</strong> entries
        </span>

        {hasActiveFilters && onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#93c5fd] hover:underline"
          >
            <X className="h-3 w-3" />
            Reset filters
          </button>
        )}
      </div>
    </section>
  );
}
