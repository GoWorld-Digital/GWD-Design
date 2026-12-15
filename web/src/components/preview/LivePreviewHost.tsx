import { useEffect, useMemo, useState } from 'react';
import { Activity, Pause, Play, Sparkles } from 'lucide-react';
import type { CatalogResource } from '../../types/catalog';
import { LIVE_COMPONENT_REGISTRY } from '../../originals/registry';
import { PreviewErrorBoundary } from './PreviewErrorBoundary';
import { PilotIframeAdapter } from './PilotIframeAdapter';
import { MediaReferencePreview } from './MediaReferencePreview';

export type PreviewBackgroundMode = 'dark' | 'light' | 'grid';

export interface LivePreviewHostProps {
  resource: CatalogResource;
  controlValues: Record<string, string | number | boolean>;
  reducedMotion: boolean;
  backgroundMode: PreviewBackgroundMode;
  resetEpoch?: number;
  onReset?: () => void;
}

const STAGE_STYLES: Record<PreviewBackgroundMode, string> = {
  dark: 'bg-[#090a0d] text-[#f4f1eb]',
  light: 'bg-[#f4f1eb] text-[#111318]',
  grid: 'bg-[#0b0e14] gwd-grid-dots text-[#f4f1eb]',
};

function resolveRegistryEntry(resource: CatalogResource) {
  const candidates = [
    resource.previewComponentId,
    resource.id,
    resource.slug,
    ...(resource.aliases ?? []),
  ].filter((val): val is string => Boolean(val));

  for (const key of candidates) {
    if (Object.prototype.hasOwnProperty.call(LIVE_COMPONENT_REGISTRY, key)) {
      return LIVE_COMPONENT_REGISTRY[key];
    }
  }
  return undefined;
}

export function LivePreviewHost({
  resource,
  controlValues,
  reducedMotion,
  backgroundMode,
  resetEpoch = 0,
  onReset,
}: LivePreviewHostProps) {
  const [paused, setPaused] = useState(false);
  const [fps, setFps] = useState<number | null>(null);
  const [lowFpsWarning, setLowFpsWarning] = useState(false);

  const isLivePreviewType =
    resource.previewType === 'live-react' || resource.previewType === 'shader-canvas';

  const registryEntry = useMemo(
    () => (isLivePreviewType ? resolveRegistryEntry(resource) : undefined),
    [isLivePreviewType, resource],
  );

  const effectiveReducedMotion = Boolean(reducedMotion || paused);

  useEffect(() => {
    setPaused(false);
    setLowFpsWarning(false);
  }, [resource.id, resetEpoch]);

  useEffect(() => {
    if (!isLivePreviewType || !registryEntry || effectiveReducedMotion) {
      setFps(null);
      setLowFpsWarning(false);
      return;
    }

    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      return;
    }

    let rafId = 0;
    let frameCount = 0;
    let windowStart = performance.now();
    let consecutiveLowWindows = 0;

    const sample = (now: number) => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        windowStart = now;
        frameCount = 0;
        rafId = window.requestAnimationFrame(sample);
        return;
      }

      frameCount += 1;
      const elapsed = now - windowStart;
      if (elapsed >= 750) {
        const measured = Math.min(120, Math.round((frameCount * 1000) / elapsed));
        setFps(measured);
        if (measured < 20) {
          consecutiveLowWindows += 1;
          if (consecutiveLowWindows >= 3) {
            setLowFpsWarning(true);
          }
        } else {
          consecutiveLowWindows = 0;
          setLowFpsWarning(false);
        }
        windowStart = now;
        frameCount = 0;
      }

      rafId = window.requestAnimationFrame(sample);
    };

    rafId = window.requestAnimationFrame(sample);
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isLivePreviewType, registryEntry, effectiveReducedMotion]);

  if (resource.previewType === 'iframe-pilot') {
    return (
      <PreviewErrorBoundary
        resetKey={`${resource.id}-${resetEpoch}`}
        resourceName={resource.name}
        onReset={onReset}
      >
        <div
          data-testid="live-preview-host"
          data-preview-type="iframe-pilot"
          data-preview-bg={backgroundMode}
          className={`w-full rounded-xl p-2 transition-colors ${STAGE_STYLES[backgroundMode]}`}
        >
          <PilotIframeAdapter pilotUrl={resource.pilotUrl} title={resource.name} />
        </div>
      </PreviewErrorBoundary>
    );
  }

  if (resource.previewType === 'reference-media') {
    return (
      <PreviewErrorBoundary
        resetKey={`${resource.id}-${resetEpoch}`}
        resourceName={resource.name}
        onReset={onReset}
      >
        <div
          data-testid="live-preview-host"
          data-preview-type="reference-media"
          data-preview-bg={backgroundMode}
          className={`w-full rounded-xl p-2 transition-colors ${STAGE_STYLES[backgroundMode]}`}
        >
          <MediaReferencePreview resource={resource} />
        </div>
      </PreviewErrorBoundary>
    );
  }

  if (!registryEntry) {
    return (
      <PreviewErrorBoundary
        resetKey={`${resource.id}-${resetEpoch}`}
        resourceName={resource.name}
        onReset={onReset}
      >
        <div
          data-testid="live-preview-host"
          data-preview-type={resource.previewType}
          data-preview-bg={backgroundMode}
          className={`w-full rounded-xl p-3 ${STAGE_STYLES[backgroundMode]}`}
        >
          <MediaReferencePreview
            resource={resource}
            noticeOverride={`Live component "${resource.previewComponentId || resource.id}" is not registered in LIVE_COMPONENT_REGISTRY. Showing safe static metadata preview instead.`}
          />
        </div>
      </PreviewErrorBoundary>
    );
  }

  const LiveComponent = registryEntry.component;
  const mergedProps: Record<string, unknown> = {
    ...registryEntry.defaultProps,
    ...controlValues,
    reducedMotion: effectiveReducedMotion,
  };

  return (
    <PreviewErrorBoundary
      resetKey={`${resource.id}-${resetEpoch}-${effectiveReducedMotion}`}
      resourceName={resource.name}
      onReset={onReset}
    >
      <div
        data-testid="live-preview-host"
        data-preview-type={resource.previewType}
        data-preview-bg={backgroundMode}
        className={`relative flex min-h-[380px] w-full flex-col overflow-hidden rounded-xl border transition-colors ${
          backgroundMode === 'light'
            ? 'border-[#d6d1c6] bg-[#f4f1eb] text-[#111318]'
            : 'border-[#262a34] ' + STAGE_STYLES[backgroundMode]
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 font-mono text-[11px] ${
            backgroundMode === 'light'
              ? 'border-[#dcd7cb] bg-[#ebe6da] text-[#3a3d46]'
              : 'border-[#262a34] bg-[#111318]/90 text-[#9ca3b3]'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span className="uppercase tracking-wider">
              {resource.previewType === 'shader-canvas'
                ? 'Interactive Canvas / Shader Host'
                : 'Isolated Live React Host'}
            </span>
            <span className="hidden opacity-60 sm:inline">· {registryEntry.id}</span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] ${
                backgroundMode === 'light'
                  ? 'border-[#cfc8b8] bg-white/70 text-[#262a34]'
                  : 'border-[#262a34] bg-[#090a0d] text-[#dce6fe]'
              }`}
              title="Live frame telemetry"
            >
              <Activity className="h-3 w-3 text-[#93c5fd]" aria-hidden="true" />
              {effectiveReducedMotion
                ? paused
                  ? 'Paused'
                  : 'Reduced Motion'
                : fps !== null
                  ? `${fps} FPS`
                  : 'Sampling…'}
            </span>

            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] transition ${
                backgroundMode === 'light'
                  ? 'border-[#cfc8b8] bg-white/80 text-[#111318] hover:bg-white'
                  : 'border-[#262a34] bg-[#171a21] text-[#dce6fe] hover:border-[#373d4c]'
              }`}
            >
              {paused ? (
                <>
                  <Play className="h-2.5 w-2.5" aria-hidden="true" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
          </div>
        </div>

        {lowFpsWarning && !effectiveReducedMotion && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 border-b border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 font-mono text-[11px] text-amber-200"
          >
            <span>Frame rate dropped below 20 FPS on this device.</span>
            <button
              type="button"
              onClick={() => setPaused(true)}
              className="rounded border border-amber-400/40 px-2 py-0.5 text-[10px] hover:bg-amber-400/20"
            >
              Pause Motion
            </button>
          </div>
        )}

        <div
          className={`flex flex-1 items-center justify-center p-4 sm:p-6 ${
            backgroundMode === 'light'
              ? 'bg-[#f4f1eb]'
              : backgroundMode === 'grid'
                ? 'gwd-grid-dots bg-[#0b0e14]'
                : 'bg-[#090a0d]'
          }`}
        >
          <div className="w-full" key={`${resource.id}-${resetEpoch}`}>
            <LiveComponent {...mergedProps} />
          </div>
        </div>
      </div>
    </PreviewErrorBoundary>
  );
}
