import { useEffect, type ReactNode } from 'react';
import {
  Grid,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  RotateCcw,
  Smartphone,
  Sun,
  Tablet,
  Wind,
} from 'lucide-react';
import type { PreviewBackgroundMode } from '../components/preview/LivePreviewHost';

export type ViewportPreset = 'desktop' | 'tablet' | 'mobile';

export interface ViewportFrameProps {
  viewport: ViewportPreset;
  onViewportChange: (viewport: ViewportPreset) => void;
  backgroundMode: PreviewBackgroundMode;
  onBackgroundModeChange: (mode: PreviewBackgroundMode) => void;
  reducedMotion: boolean;
  onReducedMotionChange: (enabled: boolean) => void;
  isFullscreen: boolean;
  onFullscreenChange: (fullscreen: boolean) => void;
  onReset: () => void;
  title?: string;
  children: ReactNode;
}

const VIEWPORT_META: Record<
  ViewportPreset,
  { label: string; pxLabel: string; widthClass: string; Icon: typeof Monitor }
> = {
  desktop: {
    label: 'Desktop',
    pxLabel: '1440px',
    widthClass: 'w-full max-w-full',
    Icon: Monitor,
  },
  tablet: {
    label: 'Tablet',
    pxLabel: '768px',
    widthClass: 'w-full max-w-[768px]',
    Icon: Tablet,
  },
  mobile: {
    label: 'Mobile',
    pxLabel: '375px',
    widthClass: 'w-full max-w-[375px]',
    Icon: Smartphone,
  },
};

const BG_OPTIONS: ReadonlyArray<{
  mode: PreviewBackgroundMode;
  label: string;
  Icon: typeof Moon;
}> = [
  { mode: 'dark', label: 'Dark Stage', Icon: Moon },
  { mode: 'light', label: 'Light Paper', Icon: Sun },
  { mode: 'grid', label: 'Grid', Icon: Grid },
];

export function ViewportFrame({
  viewport,
  onViewportChange,
  backgroundMode,
  onBackgroundModeChange,
  reducedMotion,
  onReducedMotionChange,
  isFullscreen,
  onFullscreenChange,
  onReset,
  title,
  children,
}: ViewportFrameProps) {
  useEffect(() => {
    if (!isFullscreen || typeof window === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onFullscreenChange(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, onFullscreenChange]);

  const activeMeta = VIEWPORT_META[viewport];

  const frameContent = (
    <div
      data-testid="viewport-frame"
      data-viewport={viewport}
      data-fullscreen={isFullscreen ? 'true' : 'false'}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-[#090a0d]/95 p-4 backdrop-blur-md sm:p-6'
          : 'flex flex-col overflow-hidden rounded-xl border border-[#262a34] bg-[#111318]'
      }
      role={isFullscreen ? 'dialog' : undefined}
      aria-modal={isFullscreen ? true : undefined}
      aria-label={isFullscreen ? `${title ?? 'Component'} fullscreen playground` : undefined}
    >
      {/* Playground Stage Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#262a34] bg-[#14171f] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Viewport width switcher */}
          <div
            role="group"
            aria-label="Preview viewport width"
            className="inline-flex items-center rounded-lg border border-[#262a34] bg-[#0b0d12] p-0.5"
          >
            {(Object.keys(VIEWPORT_META) as ViewportPreset[]).map((preset) => {
              const { label, pxLabel, Icon } = VIEWPORT_META[preset];
              const active = viewport === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onViewportChange(preset)}
                  aria-pressed={active}
                  title={`${label} (${pxLabel})`}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                    active
                      ? 'bg-[#1d2330] text-[#dce6fe] ring-1 ring-[#373d4c]'
                      : 'text-[#9ca3b3] hover:text-[#f4f1eb]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="text-[10px] opacity-65">{pxLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Preview background switcher */}
          <div
            role="group"
            aria-label="Preview background stage"
            className="inline-flex items-center rounded-lg border border-[#262a34] bg-[#0b0d12] p-0.5"
          >
            {BG_OPTIONS.map(({ mode, label, Icon }) => {
              const active = backgroundMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onBackgroundModeChange(mode)}
                  aria-pressed={active}
                  title={label}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] transition ${
                    active
                      ? 'bg-[#1d2330] text-[#dce6fe] ring-1 ring-[#373d4c]'
                      : 'text-[#9ca3b3] hover:text-[#f4f1eb]'
                  }`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  <span className="hidden md:inline">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Reduced Motion simulator */}
          <button
            type="button"
            onClick={() => onReducedMotionChange(!reducedMotion)}
            aria-pressed={reducedMotion}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
              reducedMotion
                ? 'border-amber-400/45 bg-amber-400/15 text-amber-200'
                : 'border-[#262a34] bg-[#0b0d12] text-[#9ca3b3] hover:border-[#373d4c] hover:text-[#f4f1eb]'
            }`}
          >
            <Wind className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reduced Motion</span>
            <span className="rounded bg-black/30 px-1 text-[10px]">
              {reducedMotion ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Reset to defaults */}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#0b0d12] px-2.5 py-1 font-mono text-[11px] text-[#9ca3b3] transition hover:border-[#373d4c] hover:text-[#f4f1eb]"
            title="Reset props, viewport, and preview state to defaults"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>

          {/* Fullscreen toggle */}
          <button
            type="button"
            onClick={() => onFullscreenChange(!isFullscreen)}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Open fullscreen preview'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#0b0d12] px-2.5 py-1 font-mono text-[11px] text-[#dce6fe] transition hover:border-[#93c5fd]/50"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Stage Viewport Well */}
      <div
        className={`relative overflow-x-auto bg-[#07080b] p-3 sm:p-5 ${
          isFullscreen ? 'flex-1 overflow-y-auto' : ''
        }`}
      >
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
          <span>
            Viewport: {activeMeta.label} ({activeMeta.pxLabel}
            {viewport === 'desktop' ? ' fluid' : ''})
          </span>
          <span>Stage: {backgroundMode}</span>
        </div>

        <div
          className={`mx-auto transition-all duration-200 ${activeMeta.widthClass} ${
            viewport !== 'desktop'
              ? 'rounded-2xl border-2 border-[#2f3545] bg-[#090a0d] p-2 shadow-panel'
              : ''
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );

  return frameContent;
}
