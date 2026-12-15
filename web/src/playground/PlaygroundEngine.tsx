import { useCallback, useEffect, useState } from 'react';
import type { CatalogResource, PlaygroundControl } from '../types/catalog';
import { LivePreviewHost, type PreviewBackgroundMode } from '../components/preview/LivePreviewHost';
import { ViewportFrame, type ViewportPreset } from './ViewportFrame';
import { ControlPanel } from './ControlPanel';

export interface PlaygroundEngineProps {
  resource: CatalogResource;
}

function buildDefaultControlValues(
  controls: PlaygroundControl[],
): Record<string, string | number | boolean> {
  const initial: Record<string, string | number | boolean> = {};
  for (const control of controls) {
    initial[control.key] = control.defaultValue;
  }
  return initial;
}

export function PlaygroundEngine({ resource }: PlaygroundEngineProps) {
  const [controlValues, setControlValues] = useState<
    Record<string, string | number | boolean>
  >(() => buildDefaultControlValues(resource.controls));
  const [viewport, setViewport] = useState<ViewportPreset>('desktop');
  const [backgroundMode, setBackgroundMode] = useState<PreviewBackgroundMode>('dark');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetEpoch, setResetEpoch] = useState(0);

  useEffect(() => {
    setControlValues(buildDefaultControlValues(resource.controls));
    setViewport('desktop');
    setBackgroundMode('dark');
    setReducedMotion(false);
    setIsFullscreen(false);
    setResetEpoch((prev) => prev + 1);
  }, [resource.id, resource.controls]);

  const handleControlChange = useCallback(
    (key: string, value: string | number | boolean) => {
      setControlValues((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleReset = useCallback(() => {
    setControlValues(buildDefaultControlValues(resource.controls));
    setViewport('desktop');
    setBackgroundMode('dark');
    setReducedMotion(false);
    setResetEpoch((prev) => prev + 1);
  }, [resource.controls]);

  return (
    <section
      data-testid="playground-engine"
      aria-label={`${resource.name} interactive playground`}
      className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]"
    >
      <ViewportFrame
        viewport={viewport}
        onViewportChange={setViewport}
        backgroundMode={backgroundMode}
        onBackgroundModeChange={setBackgroundMode}
        reducedMotion={reducedMotion}
        onReducedMotionChange={setReducedMotion}
        isFullscreen={isFullscreen}
        onFullscreenChange={setIsFullscreen}
        onReset={handleReset}
        title={resource.name}
      >
        <LivePreviewHost
          resource={resource}
          controlValues={controlValues}
          reducedMotion={reducedMotion}
          backgroundMode={backgroundMode}
          resetEpoch={resetEpoch}
          onReset={handleReset}
        />
      </ViewportFrame>

      <ControlPanel
        controls={resource.controls}
        values={controlValues}
        onChange={handleControlChange}
        onReset={handleReset}
        resource={resource}
      />
    </section>
  );
}
