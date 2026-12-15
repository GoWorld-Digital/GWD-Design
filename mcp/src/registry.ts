import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export type ResourceStatus =
  | 'REFERENCE'
  | 'EVALUATED'
  | 'APPROVED'
  | 'ADAPTED'
  | 'GWD_ORIGINAL'
  | 'PRODUCTION_READY'
  | 'DEPRECATED'
  | 'REQUIRES_REVIEW';

export type CommercialUse =
  | 'cleared'
  | 'attribution-required'
  | 'restricted-no-redistribution'
  | 'pending-owner-decision';

export interface CodeVariant {
  language: string;
  label: string;
  filename: string;
  code: string;
  verified: boolean;
}

export interface ResourceInstall {
  command: string;
  imports: string;
  configuration: string;
  usage: string;
  requirements: string[];
}

export interface CatalogResource {
  id: string;
  slug: string;
  aliases?: string[];
  name: string;
  shortDescription: string;
  description: string;
  section: string;
  sections: string[];
  category: string;
  frameworks: string[];
  source: string;
  sourceUrl?: string;
  license: string;
  licenseStatus?: string;
  commercialUse: CommercialUse;
  status: ResourceStatus;
  previewType: string;
  previewComponentId?: string;
  previewMediaUrl?: string;
  previewMediaFallbackUrl?: string;
  pilotUrl?: string;
  hasLivePreview: boolean;
  featured?: boolean;
  isNew?: boolean;
  popularScore?: number;
  visualScore?: number | null;
  deslopScore?: number | null;
  dependencies: string[];
  tags: string[];
  install: ResourceInstall;
  controls: Array<Record<string, unknown>>;
  codeVariants: CodeVariant[];
  aiPrompt: string;
  aiContext: Record<string, unknown>;
  documentationMarkdown: string;
  relatedIds: string[];
  tokens?: { colors?: string[]; fonts?: string[] };
}

export interface DesignSystemEntry {
  id: string;
  name: string;
  description: string;
  source: string;
  license: string;
  status: ResourceStatus;
  tokens: Record<string, unknown>;
  previewColors: string[];
  fontStack: string[];
  documentationMarkdown: string;
}

export interface AiRecipeEntry {
  id: string;
  title: string;
  category: string;
  summary: string;
  prompt: string;
  frameworks: string[];
  tags: string[];
  license: string;
  source: string;
}

export interface CatalogPayload {
  schemaVersion: number;
  generatedAt: string;
  counts: Record<string, number>;
  resources: CatalogResource[];
  designSystems: DesignSystemEntry[];
  aiRecipes: AiRecipeEntry[];
  collections: Array<{
    id: string;
    title: string;
    description: string;
    resourceIds: string[];
  }>;
}

export interface SearchComponentsParams {
  query?: string;
  section?: string;
  category?: string;
  framework?: string;
  status?: ResourceStatus;
  commercialUse?: CommercialUse;
  liveOnly?: boolean;
  limit?: number;
}

export interface SearchPatternsParams {
  query?: string;
  category?: string;
  framework?: string;
  includeReferences?: boolean;
  limit?: number;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function resolveDefaultCatalogPath(): string {
  if (process.env.GWD_CATALOG_PATH) {
    return path.resolve(process.env.GWD_CATALOG_PATH);
  }
  return path.resolve(__dirname, '..', '..', 'web', 'public', 'data', 'catalog.json');
}

export class CatalogRegistry {
  public readonly payload: CatalogPayload;

  constructor(catalogPath = resolveDefaultCatalogPath()) {
    if (!fs.existsSync(catalogPath)) {
      throw new Error(
        `Catalog file not found at ${catalogPath}. Run 'python scripts/build_catalog.py' first.`,
      );
    }
    this.payload = JSON.parse(fs.readFileSync(catalogPath, 'utf-8')) as CatalogPayload;
  }

  public findResource(idOrSlug: string): CatalogResource | undefined {
    const target = idOrSlug.trim();
    if (!target) return undefined;
    const exact = this.payload.resources.find(
      (r) => r.id === target || r.slug === target || (r.aliases ?? []).includes(target),
    );
    if (exact) return exact;
    const lower = target.toLowerCase();
    return this.payload.resources.find(
      (r) =>
        r.id.toLowerCase() === lower ||
        r.slug.toLowerCase() === lower ||
        (r.aliases ?? []).some((a) => a.toLowerCase() === lower),
    );
  }

  public searchComponents(params: SearchComponentsParams = {}) {
    const {
      query = '',
      section,
      category,
      framework,
      status,
      commercialUse,
      liveOnly = false,
      limit = 20,
    } = params;

    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const catLower = category?.trim().toLowerCase();
    const fwLower = framework?.trim().toLowerCase();
    const secLower = section?.trim().toLowerCase();

    const matches = this.payload.resources
      .filter((res) => {
        if (secLower && secLower !== 'all') {
          const inSec =
            res.section.toLowerCase() === secLower ||
            res.sections.some((s) => s.toLowerCase() === secLower);
          if (!inSec) return false;
        }
        if (catLower && catLower !== 'all') {
          const inCat =
            res.category.toLowerCase() === catLower ||
            res.tags.some((t) => t.toLowerCase() === catLower);
          if (!inCat) return false;
        }
        if (fwLower && fwLower !== 'all') {
          if (!res.frameworks.some((f) => f.toLowerCase() === fwLower)) return false;
        }
        if (status && res.status !== status) return false;
        if (commercialUse && res.commercialUse !== commercialUse) return false;
        if (liveOnly && !res.hasLivePreview) return false;
        if (terms.length > 0) {
          const hay = [
            res.id,
            res.slug,
            ...(res.aliases ?? []),
            res.name,
            res.shortDescription,
            res.description,
            res.category,
            res.source,
            res.license,
            ...res.frameworks,
            ...res.tags,
          ]
            .join(' ')
            .toLowerCase();
          for (const term of terms) {
            if (!hay.includes(term)) return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        const liveDiff = Number(b.hasLivePreview) - Number(a.hasLivePreview);
        if (liveDiff !== 0) return liveDiff;
        return (b.popularScore ?? 0) - (a.popularScore ?? 0) || a.name.localeCompare(b.name);
      });

    const capped = matches.slice(0, Math.max(1, Math.min(limit, 100)));
    return {
      totalMatches: matches.length,
      returned: capped.length,
      items: capped.map((r) => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        shortDescription: r.shortDescription,
        section: r.section,
        category: r.category,
        status: r.status,
        license: r.license,
        commercialUse: r.commercialUse,
        frameworks: r.frameworks,
        hasLivePreview: r.hasLivePreview,
        source: r.source,
        sourceUrl: r.sourceUrl ?? null,
        hasVerifiedCode:
          r.commercialUse !== 'restricted-no-redistribution' &&
          r.codeVariants.some((v) => v.verified),
      })),
    };
  }

  public getComponent(idOrSlug: string) {
    const res = this.findResource(idOrSlug);
    if (!res) {
      return { found: false as const, error: `Resource not found: ${idOrSlug}` };
    }
    return {
      found: true as const,
      component: {
        id: res.id,
        slug: res.slug,
        aliases: res.aliases ?? [],
        name: res.name,
        shortDescription: res.shortDescription,
        description: res.description,
        section: res.section,
        sections: res.sections,
        category: res.category,
        frameworks: res.frameworks,
        source: res.source,
        sourceUrl: res.sourceUrl ?? null,
        license: res.license,
        licenseStatus: res.licenseStatus ?? null,
        commercialUse: res.commercialUse,
        status: res.status,
        previewType: res.previewType,
        hasLivePreview: res.hasLivePreview,
        dependencies: res.dependencies,
        tags: res.tags,
        controls: res.controls,
        aiContext: res.aiContext,
        relatedIds: res.relatedIds,
        availableCodeLanguages:
          res.commercialUse === 'restricted-no-redistribution'
            ? []
            : res.codeVariants.filter((v) => v.verified).map((v) => v.language),
      },
    };
  }

  public getComponentCode(idOrSlug: string, language?: string) {
    const res = this.findResource(idOrSlug);
    if (!res) {
      return {
        allowed: false as const,
        blocked: false as const,
        error: `Resource not found: ${idOrSlug}`,
        codeVariants: [] as CodeVariant[],
      };
    }

    // STRICT LICENSE FIREWALL
    if (res.commercialUse === 'restricted-no-redistribution') {
      return {
        allowed: false as const,
        blocked: true as const,
        reason: 'LICENSE_FIREWALL_RESTRICTED_NO_REDISTRIBUTION',
        id: res.id,
        name: res.name,
        license: res.license,
        commercialUse: res.commercialUse,
        source: res.source,
        sourceUrl: res.sourceUrl ?? null,
        message:
          `Code retrieval refused for '${res.id}': commercialUse is 'restricted-no-redistribution' (${res.license}). ` +
          `GWD-Design indexes this resource strictly link-only and does not redistribute its source code. ` +
          `Use get_component_prompt or cleared GWD_ORIGINAL components instead.`,
        codeVariants: [] as CodeVariant[],
      };
    }

    const verifiedVariants = res.codeVariants.filter((v) => v.verified);
    if (verifiedVariants.length === 0) {
      return {
        allowed: false as const,
        blocked: true as const,
        reason: 'NO_VERIFIED_CODE_VARIANTS',
        id: res.id,
        name: res.name,
        license: res.license,
        commercialUse: res.commercialUse,
        source: res.source,
        sourceUrl: res.sourceUrl ?? null,
        message:
          `No verified redistributable code variants exist for '${res.id}' (status: ${res.status}, commercialUse: ${res.commercialUse}). ` +
          `Call get_component_prompt('${res.id}') to obtain its clean-room implementation specification.`,
        codeVariants: [] as CodeVariant[],
      };
    }

    const langLower = language?.trim().toLowerCase();
    const filtered = langLower
      ? verifiedVariants.filter((v) => v.language.toLowerCase() === langLower)
      : verifiedVariants;

    return {
      allowed: true as const,
      blocked: false as const,
      id: res.id,
      name: res.name,
      license: res.license,
      commercialUse: res.commercialUse,
      codeVariants: filtered.length > 0 ? filtered : verifiedVariants,
      requestedLanguageFound: langLower ? filtered.length > 0 : true,
    };
  }

  public getComponentPrompt(idOrSlug: string) {
    const res = this.findResource(idOrSlug);
    if (!res) {
      return { found: false as const, error: `Resource not found: ${idOrSlug}` };
    }
    return {
      found: true as const,
      id: res.id,
      name: res.name,
      status: res.status,
      license: res.license,
      commercialUse: res.commercialUse,
      source: res.source,
      aiPrompt: res.aiPrompt,
      aiContext: res.aiContext,
    };
  }

  public getInstallationInstructions(idOrSlug: string) {
    const res = this.findResource(idOrSlug);
    if (!res) {
      return { found: false as const, error: `Resource not found: ${idOrSlug}` };
    }
    return {
      found: true as const,
      id: res.id,
      name: res.name,
      status: res.status,
      license: res.license,
      commercialUse: res.commercialUse,
      frameworks: res.frameworks,
      dependencies: res.dependencies,
      install: res.install,
      licenseNotice:
        res.commercialUse === 'restricted-no-redistribution'
          ? 'Link-only upstream reference. Do not bundle or redistribute inside GWD libraries.'
          : res.licenseStatus ?? null,
    };
  }

  public searchDesignPatterns(params: SearchPatternsParams = {}) {
    const {
      query = '',
      category,
      framework,
      includeReferences = true,
      limit = 15,
    } = params;

    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const catLower = category?.trim().toLowerCase();
    const fwLower = framework?.trim().toLowerCase();

    const recipes = this.payload.aiRecipes
      .filter((rec) => {
        if (catLower && catLower !== 'all' && rec.category.toLowerCase() !== catLower) {
          return false;
        }
        if (fwLower && fwLower !== 'all') {
          if (!rec.frameworks.some((f) => f.toLowerCase() === fwLower)) return false;
        }
        if (terms.length > 0) {
          const hay = [rec.id, rec.title, rec.category, rec.summary, rec.prompt, ...rec.tags]
            .join(' ')
            .toLowerCase();
          for (const term of terms) {
            if (!hay.includes(term)) return false;
          }
        }
        return true;
      })
      .map((rec) => ({
        kind: 'ai-recipe' as const,
        id: rec.id,
        title: rec.title,
        category: rec.category,
        summary: rec.summary,
        frameworks: rec.frameworks,
        tags: rec.tags,
        license: rec.license,
        source: rec.source,
        prompt: rec.prompt,
      }));

    const patterns = includeReferences
      ? this.payload.resources
          .filter((res) => {
            const isPattern =
              res.id.startsWith('craft-') ||
              res.id.startsWith('page-type-') ||
              res.source === 'design-prompts';
            if (!isPattern) return false;
            if (catLower && catLower !== 'all') {
              const inCat =
                res.category.toLowerCase() === catLower ||
                res.tags.some((t) => t.toLowerCase() === catLower);
              if (!inCat) return false;
            }
            if (fwLower && fwLower !== 'all') {
              if (!res.frameworks.some((f) => f.toLowerCase() === fwLower)) return false;
            }
            if (terms.length > 0) {
              const hay = [
                res.id,
                res.slug,
                res.name,
                res.shortDescription,
                res.category,
                ...res.tags,
              ]
                .join(' ')
                .toLowerCase();
              for (const term of terms) {
                if (!hay.includes(term)) return false;
              }
            }
            return true;
          })
          .sort((a, b) => (b.popularScore ?? 0) - (a.popularScore ?? 0))
          .map((res) => ({
            kind: res.id.startsWith('craft-')
              ? ('craft-rulebook' as const)
              : res.id.startsWith('page-type-')
                ? ('page-type-blueprint' as const)
                : ('design-prompt-reference' as const),
            id: res.id,
            title: res.name,
            category: res.category,
            summary: res.shortDescription,
            frameworks: res.frameworks,
            tags: res.tags,
            license: res.license,
            source: res.source,
            prompt: res.aiPrompt.slice(0, 600),
          }))
      : [];

    const combined = [...recipes, ...patterns];
    const capped = combined.slice(0, Math.max(1, Math.min(limit, 50)));
    return {
      totalMatches: combined.length,
      returned: capped.length,
      patterns: capped,
    };
  }

  public getDesignSystem(id?: string) {
    if (!id || !id.trim()) {
      return {
        found: true as const,
        availableDesignSystems: this.payload.designSystems.map((ds) => ({
          id: ds.id,
          name: ds.name,
          status: ds.status,
          license: ds.license,
          previewColors: ds.previewColors,
          fontStack: ds.fontStack,
        })),
      };
    }
    const target = id.trim().toLowerCase();
    const match = this.payload.designSystems.find(
      (ds) => ds.id.toLowerCase() === target || ds.name.toLowerCase() === target,
    );
    if (!match) {
      return {
        found: false as const,
        error: `Design system not found: ${id}`,
        availableIds: this.payload.designSystems.map((ds) => ds.id),
      };
    }
    return {
      found: true as const,
      designSystem: match,
    };
  }

  public getRelatedComponents(idOrSlug: string, limit = 6) {
    const source = this.findResource(idOrSlug);
    if (!source) {
      return { found: false as const, error: `Resource not found: ${idOrSlug}`, related: [] };
    }

    const seen = new Set<string>([source.id]);
    const resolved: CatalogResource[] = [];

    for (const relId of source.relatedIds ?? []) {
      const hit = this.findResource(relId);
      if (hit && !seen.has(hit.id)) {
        seen.add(hit.id);
        resolved.push(hit);
        if (resolved.length >= limit) break;
      }
    }

    if (resolved.length < limit) {
      const sourceTags = new Set(source.tags.map((t) => t.toLowerCase()));
      const scored = this.payload.resources
        .filter((candidate) => !seen.has(candidate.id))
        .map((candidate) => {
          let score = 0;
          if (candidate.category.toLowerCase() === source.category.toLowerCase()) score += 4;
          if (candidate.section === source.section) score += 2;
          if (candidate.hasLivePreview) score += 2;
          for (const t of candidate.tags) {
            if (sourceTags.has(t.toLowerCase())) score += 1;
          }
          return { candidate, score };
        })
        .filter((x) => x.score > 0)
        .sort(
          (a, b) =>
            b.score - a.score || (b.candidate.popularScore ?? 0) - (a.candidate.popularScore ?? 0),
        );

      for (const entry of scored) {
        if (resolved.length >= limit) break;
        resolved.push(entry.candidate);
      }
    }

    return {
      found: true as const,
      sourceId: source.id,
      related: resolved.map((r) => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        category: r.category,
        status: r.status,
        commercialUse: r.commercialUse,
        hasLivePreview: r.hasLivePreview,
        shortDescription: r.shortDescription,
      })),
    };
  }
}
