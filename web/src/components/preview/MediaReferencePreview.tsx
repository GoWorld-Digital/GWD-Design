import { useEffect, useState } from 'react';
import { ExternalLink, Film, ImageOff, Info, Lock, ShieldAlert } from 'lucide-react';
import type { CatalogResource } from '../../types/catalog';

export interface MediaReferencePreviewProps {
  resource: CatalogResource;
  noticeOverride?: string;
}

function isVideoUrl(url?: string): boolean {
  if (!url) return false;
  const clean = url.split('?')[0]?.toLowerCase() ?? '';
  return clean.endsWith('.mp4') || clean.endsWith('.webm') || clean.endsWith('.mov');
}

export function MediaReferencePreview({
  resource,
  noticeOverride,
}: MediaReferencePreviewProps) {
  const [mediaSrc, setMediaSrc] = useState<string | undefined>(resource.previewMediaUrl);
  const [mediaFailed, setMediaFailed] = useState(false);

  useEffect(() => {
    setMediaSrc(resource.previewMediaUrl);
    setMediaFailed(false);
  }, [resource.id, resource.previewMediaUrl]);

  const isRestricted = resource.commercialUse === 'restricted-no-redistribution';
  const isVideo = isVideoUrl(mediaSrc);
  const palette = resource.tokens?.colors?.slice(0, 6) ?? [];

  const handleMediaError = () => {
    if (resource.previewMediaFallbackUrl && mediaSrc !== resource.previewMediaFallbackUrl) {
      setMediaSrc(resource.previewMediaFallbackUrl);
      return;
    }
    setMediaFailed(true);
  };

  return (
    <div
      data-testid="media-reference-preview"
      className="flex w-full flex-col overflow-hidden rounded-xl border border-[#262a34] bg-[#0b0d12]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262a34] bg-[#111318] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#9ca3b3]">
          {isRestricted ? (
            <Lock className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
          ) : isVideo ? (
            <Film className="h-3.5 w-3.5 text-[#93c5fd]" aria-hidden="true" />
          ) : (
            <Info className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          )}
          <span className="uppercase tracking-wider">
            {isRestricted
              ? 'External Link-Only Reference'
              : isVideo
                ? 'Reference Video Preview'
                : 'Reference Media Preview'}
          </span>
        </div>

        {resource.sourceUrl && (
          <a
            href={resource.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#262a34] bg-[#171a21] px-2.5 py-1 font-mono text-[11px] text-[#dce6fe] transition hover:border-[#93c5fd]/50 hover:bg-[#1e232e]"
          >
            Upstream Repository
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="relative flex min-h-[320px] w-full items-center justify-center bg-[#080a0e] p-4">
        {mediaSrc && !mediaFailed ? (
          isVideo ? (
            <video
              src={mediaSrc}
              controls
              muted
              playsInline
              preload="metadata"
              onError={handleMediaError}
              className="max-h-[520px] w-full rounded-lg border border-[#262a34] bg-black object-contain"
            />
          ) : (
            <img
              src={mediaSrc}
              alt={`${resource.name} reference preview`}
              loading="lazy"
              onError={handleMediaError}
              className="max-h-[520px] w-auto max-w-full rounded-lg border border-[#262a34] object-contain"
            />
          )
        ) : (
          <div className="gwd-grid-dots flex w-full max-w-xl flex-col items-center gap-4 rounded-xl border border-[#262a34] bg-[#111318]/90 p-8 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#373d4c] bg-[#171a21]">
              {isRestricted ? (
                <Lock className="h-5 w-5 text-rose-300" aria-hidden="true" />
              ) : (
                <ImageOff className="h-5 w-5 text-[#9ca3b3]" aria-hidden="true" />
              )}
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#93c5fd]">
                {resource.source} · {resource.category}
              </p>
              <h3 className="text-lg font-semibold text-[#f4f1eb]">{resource.name}</h3>
              <p className="text-xs leading-relaxed text-[#9ca3b3]">
                {resource.shortDescription || resource.description}
              </p>
            </div>

            {palette.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {palette.map((color, idx) => (
                  <span
                    key={`${color}-${idx}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#262a34] bg-[#090a0d] px-2.5 py-1 font-mono text-[10px] text-[#dce6fe]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-white/20"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    {color}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 border-t border-[#262a34] bg-[#111318] px-4 py-3 text-xs">
        <div className="flex items-start gap-2.5">
          <ShieldAlert
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              isRestricted ? 'text-rose-300' : 'text-amber-300'
            }`}
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-medium text-[#f4f1eb]">
              {noticeOverride ||
                (isRestricted
                  ? 'Governance Boundary: External upstream code is NOT executed or redistributed.'
                  : 'Reference Media Attribution & License Notice')}
            </p>
            <p className="text-[#9ca3b3] leading-relaxed">
              {isRestricted
                ? `Source "${resource.source}" is governed by "${resource.license}". Previewing executes zero third-party component scripts; inspect the upstream repository directly to review licensing and installation.`
                : `Source: ${resource.source}${resource.author ? ` · Author: ${resource.author}` : ''} · License: ${resource.license}. Preview screenshots and videos are pinned reference media only and require independent rights clearance or GWD re-rendering before commercial redistribution.`}
            </p>
            {resource.licenseStatus && (
              <p className="font-mono text-[11px] text-[#6b7282]">{resource.licenseStatus}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
