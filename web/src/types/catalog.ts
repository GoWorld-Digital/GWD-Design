export type ResourceStatus =
  | 'REFERENCE'
  | 'EVALUATED'
  | 'APPROVED'
  | 'ADAPTED'
  | 'GWD_ORIGINAL'
  | 'PRODUCTION_READY'
  | 'DEPRECATED'
  | 'REQUIRES_REVIEW';

export type ResourceSection =
  | 'components'
  | 'backgrounds'
  | 'blocks'
  | 'design-systems'
  | 'ai-design'
  | 'originals';

export type PropControlType = 'range' | 'select' | 'color' | 'boolean' | 'text';

export interface PlaygroundControlOption {
  label: string;
  value: string;
}

export interface PlaygroundControl {
  key: string;
  label: string;
  type: PropControlType;
  defaultValue: string | number | boolean;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: PlaygroundControlOption[];
  description?: string;
}

export type CodeLanguage =
  | 'tsx'
  | 'ts'
  | 'jsx'
  | 'js'
  | 'vue'
  | 'solid'
  | 'css'
  | 'tailwind'
  | 'html';

export interface CodeVariant {
  language: CodeLanguage;
  label: string;
  filename: string;
  code: string;
  verified: boolean;
}

export type CommercialUse =
  | 'cleared'
  | 'attribution-required'
  | 'restricted-no-redistribution'
  | 'pending-owner-decision';

export type PreviewType =
  | 'live-react'
  | 'iframe-pilot'
  | 'shader-canvas'
  | 'reference-media';

export interface ResourceInstall {
  command: string;
  imports: string;
  configuration: string;
  usage: string;
  requirements: string[];
}

export interface AiPropDoc {
  name: string;
  type: string;
  default: string | number | boolean;
  description: string;
}

export interface AiAccessibilityInfo {
  reviewed: boolean;
  reducedMotionSupported: boolean;
  keyboardNavigable: boolean;
  notes: string;
}

export interface ResourceAiContext {
  id: string;
  name: string;
  description: string;
  source: string;
  license: string;
  frameworks: string[];
  dependencies: string[];
  props: AiPropDoc[];
  usage: string;
  limitations: string[];
  accessibility: AiAccessibilityInfo;
  responsiveBehaviour: string;
  relatedIds: string[];
}

export interface ResourceTokens {
  colors?: string[];
  fonts?: string[];
}

export interface CatalogResource {
  id: string;
  slug: string;
  aliases?: string[];
  name: string;
  shortDescription: string;
  description: string;
  section: ResourceSection;
  sections: ResourceSection[];
  category: string;
  frameworks: string[];
  source: string;
  sourceUrl?: string;
  license: string;
  licenseStatus?: string;
  commercialUse: CommercialUse;
  status: ResourceStatus;
  previewType: PreviewType;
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
  controls: PlaygroundControl[];
  codeVariants: CodeVariant[];
  aiPrompt: string;
  aiContext: ResourceAiContext;
  documentationMarkdown: string;
  relatedIds: string[];
  tokens?: ResourceTokens;
  industry?: string;
  author?: string;
}

export interface DesignSystemTokens {
  colors: Record<string, string>;
  typography: Record<string, string>;
  spacing: Record<string, string>;
  radii: Record<string, string>;
  shadows: Record<string, string>;
  borders: Record<string, string>;
  motion: Record<string, string>;
  breakpoints: Record<string, string>;
  accessibility: string[];
}

export interface DesignSystemEntry {
  id: string;
  name: string;
  description: string;
  source: string;
  license: string;
  status: ResourceStatus;
  tokens: DesignSystemTokens;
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

export interface CollectionEntry {
  id: string;
  title: string;
  description: string;
  resourceIds: string[];
}

export interface CatalogPayload {
  schemaVersion: number;
  generatedAt: string;
  counts: Record<string, number>;
  resources: CatalogResource[];
  designSystems: DesignSystemEntry[];
  aiRecipes: AiRecipeEntry[];
  collections: CollectionEntry[];
}
