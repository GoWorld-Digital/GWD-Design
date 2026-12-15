import { useCallback, useEffect, useState } from 'react';
import type {
  CatalogPayload,
  CatalogResource,
  CommercialUse,
  ResourceSection,
  ResourceStatus,
} from '../types/catalog';

export const COMPONENT_CATEGORIES = [
  'Text Animations',
  'Animations',
  'UI Components',
  'Micro Interactions',
  'Backgrounds',
  'Navigation',
  'Cards',
  'Buttons',
  'Forms',
  'Layouts',
  'Visual Effects',
  '3D and Canvas',
] as const;

export const BACKGROUND_SUBCATEGORIES = [
  'Gradients',
  'Particles',
  'Shader effects',
  'WebGL',
  'WebGPU',
  'GLSL',
  'Canvas',
  'Interactive backgrounds',
  'Generative graphics',
  '3D effects',
] as const;

export const BLOCK_CATEGORIES = [
  'Hero sections',
  'Features',
  'Pricing',
  'Testimonials',
  'Navigation',
  'Footers',
  'Dashboards',
  'Product showcases',
  'Landing page sections',
] as const;

export interface CatalogFilterOptions {
  query?: string;
  section?: ResourceSection | 'all';
  category?: string;
  framework?: string;
  source?: string;
  status?: ResourceStatus | 'all';
  commercialUse?: CommercialUse | 'all';
  license?: string;
  liveOnly?: boolean;
  originalsOnly?: boolean;
  excludeExternalReferences?: boolean;
  tag?: string;
  sort?: 'featured' | 'popular' | 'visual' | 'name' | 'newest';
}

let cachedPayload: CatalogPayload | null = null;
let inflightLoad: Promise<CatalogPayload> | null = null;

export function clearCatalogCache(): void {
  cachedPayload = null;
  inflightLoad = null;
}

export async function loadCatalog(forceRefresh = false): Promise<CatalogPayload> {
  if (!forceRefresh && cachedPayload) {
    return cachedPayload;
  }
  if (!forceRefresh && inflightLoad) {
    return inflightLoad;
  }

  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const url = `${normalizedBase}data/catalog.json`;

  inflightLoad = fetch(url, { headers: { Accept: 'application/json' } })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to load catalog (${response.status} ${response.statusText})`);
      }
      const data = (await response.json()) as CatalogPayload;
      cachedPayload = data;
      return data;
    })
    .finally(() => {
      inflightLoad = null;
    });

  return inflightLoad;
}

export function useCatalog(): {
  catalog: CatalogPayload | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
} {
  const [catalog, setCatalog] = useState<CatalogPayload | null>(() => cachedPayload);
  const [loading, setLoading] = useState<boolean>(() => !cachedPayload);
  const [error, setError] = useState<string | null>(null);
  const [reloadEpoch, setReloadEpoch] = useState(0);

  const reload = useCallback(() => {
    clearCatalogCache();
    setReloadEpoch((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let active = true;
    if (!cachedPayload || reloadEpoch > 0) {
      setLoading(true);
      setError(null);
    }

    loadCatalog(reloadEpoch > 0)
      .then((data) => {
        if (!active) return;
        setCatalog(data);
        setLoading(false);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'Unable to load catalog data.';
        setError(message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadEpoch]);

  return { catalog, loading, error, reload };
}

export function findResource(
  resources: readonly CatalogResource[],
  idOrSlug: string | undefined,
): CatalogResource | undefined {
  if (!idOrSlug) return undefined;
  const target = idOrSlug.trim();
  if (!target) return undefined;

  const exact = resources.find(
    (item) =>
      item.id === target ||
      item.slug === target ||
      (Array.isArray(item.aliases) && item.aliases.includes(target)),
  );
  if (exact) return exact;

  const lower = target.toLowerCase();
  return resources.find(
    (item) =>
      item.id.toLowerCase() === lower ||
      item.slug.toLowerCase() === lower ||
      (Array.isArray(item.aliases) &&
        item.aliases.some((alias) => alias.toLowerCase() === lower)),
  );
}

export function isOriginalResource(resource: CatalogResource): boolean {
  return (
    (resource.source === 'gwd-original' || resource.status === 'GWD_ORIGINAL') &&
    resource.status !== 'REFERENCE' &&
    resource.commercialUse !== 'restricted-no-redistribution'
  );
}

export function isRestrictedReference(resource: CatalogResource): boolean {
  return (
    resource.commercialUse === 'restricted-no-redistribution' ||
    (resource.status === 'REFERENCE' && resource.codeVariants.length === 0)
  );
}

export function getRelatedResources(
  resources: readonly CatalogResource[],
  resource: CatalogResource,
  limit = 6,
): CatalogResource[] {
  const seen = new Set<string>([resource.id]);
  const resolved: CatalogResource[] = [];

  for (const relId of resource.relatedIds ?? []) {
    const found = findResource(resources, relId);
    if (found && !seen.has(found.id)) {
      seen.add(found.id);
      resolved.push(found);
      if (resolved.length >= limit) return resolved;
    }
  }

  const sourceTags = new Set(resource.tags.map((t) => t.toLowerCase()));
  const candidates = resources
    .filter((candidate) => !seen.has(candidate.id))
    .map((candidate) => {
      let score = 0;
      if (candidate.category.toLowerCase() === resource.category.toLowerCase()) score += 4;
      if (candidate.section === resource.section) score += 2;
      if (candidate.hasLivePreview) score += 2;
      if (isOriginalResource(candidate)) score += 1;
      for (const tag of candidate.tags) {
        if (sourceTags.has(tag.toLowerCase())) score += 1;
      }
      return { candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (b.candidate.popularScore ?? 0) - (a.candidate.popularScore ?? 0);
    });

  for (const entry of candidates) {
    if (resolved.length >= limit) break;
    resolved.push(entry.candidate);
  }

  return resolved;
}

export function filterResources(
  resources: readonly CatalogResource[],
  options: CatalogFilterOptions = {},
): CatalogResource[] {
  const {
    query = '',
    section = 'all',
    category = 'all',
    framework = 'all',
    source = 'all',
    status = 'all',
    commercialUse = 'all',
    license = 'all',
    liveOnly = false,
    originalsOnly = false,
    excludeExternalReferences = false,
    tag = 'all',
    sort = 'featured',
  } = options;

  const q = query.trim().toLowerCase();
  const catLower = category.trim().toLowerCase();
  const fwLower = framework.trim().toLowerCase();
  const srcLower = source.trim().toLowerCase();
  const licLower = license.trim().toLowerCase();
  const tagLower = tag.trim().toLowerCase();

  const filtered = resources.filter((resource) => {
    if (originalsOnly && !isOriginalResource(resource)) {
      return false;
    }

    if (
      excludeExternalReferences &&
      (resource.status === 'REFERENCE' ||
        resource.commercialUse === 'restricted-no-redistribution' ||
        resource.source !== 'gwd-original')
    ) {
      return false;
    }

    if (section !== 'all') {
      const inSections =
        resource.section === section ||
        (Array.isArray(resource.sections) && resource.sections.includes(section));
      if (!inSections) return false;
    }

    if (category && catLower !== 'all') {
      const matchesCat =
        resource.category.toLowerCase() === catLower ||
        resource.tags.some((t) => t.toLowerCase() === catLower);
      if (!matchesCat) return false;
    }

    if (framework && fwLower !== 'all') {
      const matchesFw = resource.frameworks.some((fw) => fw.toLowerCase() === fwLower);
      if (!matchesFw) return false;
    }

    if (source && srcLower !== 'all') {
      if (resource.source.toLowerCase() !== srcLower) return false;
    }

    if (status !== 'all' && resource.status !== status) {
      return false;
    }

    if (commercialUse !== 'all' && resource.commercialUse !== commercialUse) {
      return false;
    }

    if (license && licLower !== 'all') {
      if (!resource.license.toLowerCase().includes(licLower)) return false;
    }

    if (liveOnly && !resource.hasLivePreview) {
      return false;
    }

    if (tag && tagLower !== 'all') {
      const matchesTag = resource.tags.some((t) => t.toLowerCase() === tagLower);
      if (!matchesTag) return false;
    }

    if (q.length > 0) {
      const haystack = [
        resource.id,
        resource.slug,
        ...(resource.aliases ?? []),
        resource.name,
        resource.shortDescription,
        resource.description,
        resource.category,
        resource.source,
        resource.license,
        resource.industry ?? '',
        ...resource.frameworks,
        ...resource.tags,
      ]
        .join(' ')
        .toLowerCase();

      const terms = q.split(/\s+/).filter(Boolean);
      for (const term of terms) {
        if (!haystack.includes(term)) return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sort) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'popular':
        return (b.popularScore ?? 0) - (a.popularScore ?? 0) || a.name.localeCompare(b.name);
      case 'visual':
        return (b.visualScore ?? -1) - (a.visualScore ?? -1) || a.name.localeCompare(b.name);
      case 'newest': {
        const newDiff = Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
        if (newDiff !== 0) return newDiff;
        const origDiff = Number(isOriginalResource(b)) - Number(isOriginalResource(a));
        if (origDiff !== 0) return origDiff;
        return (b.popularScore ?? 0) - (a.popularScore ?? 0);
      }
      case 'featured':
      default: {
        const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        if (featDiff !== 0) return featDiff;
        const liveDiff = Number(Boolean(b.hasLivePreview)) - Number(Boolean(a.hasLivePreview));
        if (liveDiff !== 0) return liveDiff;
        const origDiff = Number(isOriginalResource(b)) - Number(isOriginalResource(a));
        if (origDiff !== 0) return origDiff;
        return (b.popularScore ?? 0) - (a.popularScore ?? 0) || a.name.localeCompare(b.name);
      }
    }
  });

  return sorted;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below when Clipboard API is blocked.
    }
  }

  if (typeof document === 'undefined') return false;

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8',
): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const blob = new Blob([content], { type: mimeType });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}
