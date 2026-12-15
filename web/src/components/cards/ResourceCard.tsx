import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Film,
  Layers,
  Lock,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { CatalogResource } from '../../types/catalog';
import { isOriginalResource, isRestrictedReference } from '../../lib/catalog';
import { CommercialUseBadge, StatusBadge } from './StatusBadge';

interface ResourceCardProps {
  resource: CatalogResource;
  variant?: 'default' | 'compact';
}

function isVideoAsset(url?: string): boolean {
  if (!url) return false;
  const clean = url.split('?')[0]?.toLowerCase() ?? '';
  return clean.endsWith('.mp4') || clean.endsWith('.webm');
}

function ResourceThumbnail({ resource }: { resource: CatalogResource }) {
  const [imgSrc, setImgSrc] = useState<string | undefined>(resource.previewMediaUrl);
  const [mediaFailed, setMediaFailed] = useState(false);

  const isVideo = isVideoAsset(imgSrc);
  const palette = resource.tokens?.colors?.slice(0, 4) ?? ['#93c5fd', '#34d399', '#1e293b'];
  const isOriginal = isOriginalResource(resource);
  const restricted = isRestrictedReference(resource);

  if (imgSrc && !mediaFailed) {
    if (isVideo) {
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0d1016]">
          <video
            src={imgSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
            onError={() => {
              if (
                resource.previewMediaFallbackUrl &&
                imgSrc !== resource.previewMediaFallbackUrl
              ) {
                setImgSrc(resource.previewMediaFallbackUrl);
              } else {
                setMediaFailed(true);
              }
            }}
          />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-[#dce6fe] backdrop-blur">
            <Film className="h-3 w-3" />
            MOTION PREVIEW
          </span>
        </div>
      );
    }

    return (
      <img
        src={imgSrc}
        alt={`${resource.name} preview`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
        onError={() => {
          if (
            resource.previewMediaFallbackUrl &&
            imgSrc !== resource.previewMediaFallbackUrl
          ) {
            setImgSrc(resource.previewMediaFallbackUrl);
          } else {
            setMediaFailed(true);
          }
        }}
      />
    );
  }

  return (
    <div className="gwd-grid-dots relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c0f15] p-4">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-2xl"
        style={{
          background: `radial-gradient(circle, ${palette[0] ?? '#93c5fd'}, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded border border-[#262a34] bg-[#111318]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9ca3b3]">
          {resource.previewType === 'shader-canvas'
            ? 'Canvas / Shader'
            : resource.previewType === 'iframe-pilot'
              ? 'Pilot Sandbox'
              : resource.previewType === 'live-react'
                ? 'React + TS Live'
                : 'Reference Spec'}
        </span>

        {palette.length > 0 && (
          <div className="flex items-center gap-1" aria-hidden="true">
            {palette.map((color, index) => (
              <span
                key={`${color}-${index}`}
                className="h-2.5 w-2.5 rounded-full border border-white/15"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 my-auto flex flex-col gap-1 py-2">
        <div className="flex items-center gap-2 font-mono text-xs text-[#dce6fe]">
          {isOriginal ? (
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          ) : restricted ? (
            <Lock className="h-3.5 w-3.5 text-rose-400" />
          ) : (
            <Terminal className="h-3.5 w-3.5 text-[#93c5fd]" />
          )}
          <span className="truncate">{resource.id}</span>
        </div>
        <div className="font-mono text-[11px] text-[#6b7282]">
          {resource.controls.length > 0
            ? `${resource.controls.length} interactive controls`
            : resource.tags.slice(0, 3).join(' · ') || resource.category}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/5 pt-2 font-mono text-[10px] text-[#6b7282]">
        <span>{resource.frameworks.slice(0, 2).join(' · ') || 'Framework-Agnostic'}</span>
        <span>{resource.hasLivePreview ? 'Interactive Ready' : 'Spec / Link'}</span>
      </div>
    </div>
  );
}

export function ResourceCard({ resource, variant = 'default' }: ResourceCardProps) {
  const detailPath = `/components/${encodeURIComponent(resource.slug || resource.id)}`;
  const restricted = isRestrictedReference(resource);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#262a34] bg-[#111318] transition duration-200 hover:border-[#3c4456] hover:bg-[#14171f]">
      <Link
        to={detailPath}
        className={`relative block w-full overflow-hidden border-b border-[#262a34] bg-[#0b0d12] ${
          variant === 'compact' ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
        aria-label={`Open ${resource.name} details and playground`}
      >
        <ResourceThumbnail resource={resource} />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <StatusBadge
            status={resource.status}
            commercialUse={resource.commercialUse}
            hasLivePreview={resource.hasLivePreview}
            compact
          />
          {typeof resource.visualScore === 'number' && (
            <span
              className="shrink-0 rounded border border-[#262a34] bg-[#0d1015] px-1.5 py-0.5 font-mono text-[10px] text-[#dce6fe]"
              title="Visual benchmark score"
            >
              V:{resource.visualScore.toFixed(1)}
            </span>
          )}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9ca3b3]">
              {resource.category}
            </span>
            <span className="truncate font-mono text-[10px] text-[#6b7282]">{resource.source}</span>
          </div>

          <h3 className="text-base font-semibold leading-snug tracking-tight text-[#f4f1eb] transition group-hover:text-[#dce6fe]">
            <Link to={detailPath} className="hover:underline">
              {resource.name}
            </Link>
          </h3>

          <p className="line-clamp-2 text-xs leading-relaxed text-[#9ca3b3]">
            {resource.shortDescription || resource.description}
          </p>
        </div>

        <div className="mt-auto space-y-2.5 pt-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {resource.frameworks.slice(0, 3).map((fw) => (
              <span
                key={fw}
                className="rounded border border-[#262a34] bg-[#171a21] px-1.5 py-0.5 font-mono text-[10px] text-[#d4d8e2]"
              >
                {fw}
              </span>
            ))}
            {resource.frameworks.length > 3 && (
              <span className="font-mono text-[10px] text-[#6b7282]">
                +{resource.frameworks.length - 3}
              </span>
            )}
            <CommercialUseBadge commercialUse={resource.commercialUse} />
          </div>

          <div className="flex items-center justify-between border-t border-[#222630] pt-2.5 text-xs">
            <span className="truncate font-mono text-[11px] text-[#9ca3b3]" title={resource.license}>
              {resource.license}
            </span>

            <div className="flex shrink-0 items-center gap-2">
              {restricted && resource.sourceUrl && (
                <a
                  href={resource.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-[#2d323f] px-2 py-1 font-mono text-[11px] text-[#9ca3b3] transition hover:border-[#93c5fd]/40 hover:text-[#f4f1eb]"
                  title="Open upstream repository"
                >
                  Upstream
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              <Link
                to={detailPath}
                className="inline-flex items-center gap-1 rounded border border-[#2f3545] bg-[#171a21] px-2.5 py-1 font-mono text-[11px] font-medium text-[#dce6fe] transition hover:border-[#93c5fd]/60 hover:bg-[#1e232e]"
              >
                {resource.hasLivePreview ? (
                  <>
                    <Code2 className="h-3 w-3 text-[#93c5fd]" />
                    Playground
                  </>
                ) : (
                  <>
                    <Layers className="h-3 w-3 text-[#9ca3b3]" />
                    Inspect
                  </>
                )}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
