import type React from 'react';

import { GwdAsciiStream } from './flagships/GwdAsciiStream';
import { GwdNeuralField } from './flagships/GwdNeuralField';
import { GwdPortal } from './flagships/GwdPortal';
import { GwdParticleField } from './flagships/GwdParticleField';
import { GwdGradientMotion } from './flagships/GwdGradientMotion';
import { GwdInteractiveGrid } from './flagships/GwdInteractiveGrid';

import { GwdSplitText } from './components/GwdSplitText';
import { GwdScrambleText } from './components/GwdScrambleText';
import { GwdTypewriterStream } from './components/GwdTypewriterStream';
import { GwdScrollReveal } from './components/GwdScrollReveal';
import { GwdBeamBorder } from './components/GwdBeamBorder';
import { GwdNoiseOverlay } from './components/GwdNoiseOverlay';
import { GwdMagneticButton } from './components/GwdMagneticButton';
import { GwdCopyChip } from './components/GwdCopyChip';
import { GwdCommandPalette } from './components/GwdCommandPalette';
import { GwdFloatingDock } from './components/GwdFloatingDock';
import { GwdSegmentedTabs } from './components/GwdSegmentedTabs';
import { GwdSpotlightCard } from './components/GwdSpotlightCard';
import { GwdMetricTile } from './components/GwdMetricTile';
import { GwdTokenInput } from './components/GwdTokenInput';
import { GwdBentoFrame } from './components/GwdBentoFrame';
import { GwdOrbitTelemetry } from './components/GwdOrbitTelemetry';

import { GwdHeroLab } from './blocks/GwdHeroLab';
import { GwdFeaturesBento } from './blocks/GwdFeaturesBento';
import { GwdPricingMatrix } from './blocks/GwdPricingMatrix';
import { GwdTestimonialRail } from './blocks/GwdTestimonialRail';
import { GwdNavbarGlass } from './blocks/GwdNavbarGlass';
import { GwdFooterStudio } from './blocks/GwdFooterStudio';
import { GwdDashboardTelemetry } from './blocks/GwdDashboardTelemetry';
import { GwdShowcaseSplit } from './blocks/GwdShowcaseSplit';

export interface LiveComponentRegistryEntry {
  id: string;
  component: React.ComponentType<Record<string, any>>;
  defaultProps: Record<string, any>;
}

export const LIVE_COMPONENT_REGISTRY: Record<string, LiveComponentRegistryEntry> = {
  'gwd-ascii-stream': {
    id: 'gwd-ascii-stream',
    component: GwdAsciiStream as React.ComponentType<Record<string, any>>,
    defaultProps: {
      charset: 'telemetry',
      speed: 1,
      density: 14,
      color: '#93c5fd',
      turbulence: 0.85,
      interactive: true,
    },
  },
  'gwd-neural-field': {
    id: 'gwd-neural-field',
    component: GwdNeuralField as React.ComponentType<Record<string, any>>,
    defaultProps: {
      nodeCount: 48,
      linkDistance: 135,
      speed: 0.8,
      pulseRate: 0.45,
      color: '#34d399',
      pointerAttract: true,
    },
  },
  'gwd-portal': {
    id: 'gwd-portal',
    component: GwdPortal as React.ComponentType<Record<string, any>>,
    defaultProps: {
      ringCount: 16,
      rotationSpeed: 0.9,
      glowIntensity: 0.7,
      geometry: 'rings',
      color: '#dce6fe',
      accentColor: '#34d399',
      diving: false,
    },
  },
  'gwd-particle-field': {
    id: 'gwd-particle-field',
    component: GwdParticleField as React.ComponentType<Record<string, any>>,
    defaultProps: {
      particleCount: 85,
      speed: 1,
      particleSize: 2.2,
      linkOpacity: 0.25,
      pointerMode: 'repel',
      color: '#93c5fd',
    },
  },
  'gwd-gradient-motion': {
    id: 'gwd-gradient-motion',
    component: GwdGradientMotion as React.ComponentType<Record<string, any>>,
    defaultProps: {
      palette: 'obsidian-ice',
      speed: 0.7,
      softness: 68,
      grain: 0.08,
      cursorDrift: true,
      showOverlayLabel: true,
    },
  },
  'gwd-interactive-grid': {
    id: 'gwd-interactive-grid',
    component: GwdInteractiveGrid as React.ComponentType<Record<string, any>>,
    defaultProps: {
      spacing: 32,
      dotRadius: 1.6,
      spotlightRadius: 190,
      showLines: true,
      showHud: true,
      accentColor: '#93c5fd',
    },
  },
  'gwd-split-text': {
    id: 'gwd-split-text',
    component: GwdSplitText as React.ComponentType<Record<string, any>>,
    defaultProps: {
      text: 'Design engineering built for real velocity.',
      splitBy: 'words',
      staggerMs: 45,
      durationMs: 520,
      direction: 'up',
      accentColor: '#dce6fe',
    },
  },
  'gwd-scramble-text': {
    id: 'gwd-scramble-text',
    component: GwdScrambleText as React.ComponentType<Record<string, any>>,
    defaultProps: {
      text: 'SYSTEM PROTOCOL VERIFIED',
      speedMs: 34,
      glyphSet: 'hex',
      triggerMode: 'mount',
      accentColor: '#34d399',
    },
  },
  'gwd-typewriter-stream': {
    id: 'gwd-typewriter-stream',
    component: GwdTypewriterStream as React.ComponentType<Record<string, any>>,
    defaultProps: {
      text: 'Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production',
      charDelayMs: 36,
      pauseMs: 1200,
      cursorStyle: 'bar',
      loop: true,
      accentColor: '#93c5fd',
    },
  },
  'gwd-scroll-reveal': {
    id: 'gwd-scroll-reveal',
    component: GwdScrollReveal as React.ComponentType<Record<string, any>>,
    defaultProps: {
      direction: 'up',
      distance: 24,
      durationMs: 560,
      staggerMs: 90,
    },
  },
  'gwd-beam-border': {
    id: 'gwd-beam-border',
    component: GwdBeamBorder as React.ComponentType<Record<string, any>>,
    defaultProps: {
      title: 'Continuous Surface Telemetry',
      subtitle: 'Single-pass conic luminance beam wrapped cleanly around architectural containers.',
      beamColor: '#93c5fd',
      durationSec: 4,
      borderWidth: 2,
      glow: true,
    },
  },
  'gwd-noise-overlay': {
    id: 'gwd-noise-overlay',
    component: GwdNoiseOverlay as React.ComponentType<Record<string, any>>,
    defaultProps: {
      opacity: 0.14,
      grainSize: 2,
      refreshFps: 12,
      tintColor: '#e2e8f0',
    },
  },
  'gwd-magnetic-button': {
    id: 'gwd-magnetic-button',
    component: GwdMagneticButton as React.ComponentType<Record<string, any>>,
    defaultProps: {
      label: 'Launch Workspace',
      strength: 0.35,
      variant: 'primary',
      accentColor: '#dce6fe',
      pulseRing: true,
    },
  },
  'gwd-copy-chip': {
    id: 'gwd-copy-chip',
    component: GwdCopyChip as React.ComponentType<Record<string, any>>,
    defaultProps: {
      value: 'npx @gwd-design/cli add gwd-ascii-stream',
      prefix: '$',
      accentColor: '#34d399',
      resetDelayMs: 1800,
    },
  },
  'gwd-command-palette': {
    id: 'gwd-command-palette',
    component: GwdCommandPalette as React.ComponentType<Record<string, any>>,
    defaultProps: {
      placeholder: 'Jump to component, token, or AI recipe...',
      accentColor: '#93c5fd',
      showShortcutBadge: true,
    },
  },
  'gwd-floating-dock': {
    id: 'gwd-floating-dock',
    component: GwdFloatingDock as React.ComponentType<Record<string, any>>,
    defaultProps: {
      magnification: 1.38,
      accentColor: '#93c5fd',
      showLabels: true,
    },
  },
  'gwd-segmented-tabs': {
    id: 'gwd-segmented-tabs',
    component: GwdSegmentedTabs as React.ComponentType<Record<string, any>>,
    defaultProps: {
      accentColor: '#dce6fe',
      variant: 'pill',
    },
  },
  'gwd-spotlight-card': {
    id: 'gwd-spotlight-card',
    component: GwdSpotlightCard as React.ComponentType<Record<string, any>>,
    defaultProps: {
      badge: 'GWD VERIFIED MODULE',
      title: 'Cursor-Tracked Surface Illumination',
      description: 'Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates.',
      spotlightColor: '#93c5fd',
      spotlightRadius: 220,
    },
  },
  'gwd-metric-tile': {
    id: 'gwd-metric-tile',
    component: GwdMetricTile as React.ComponentType<Record<string, any>>,
    defaultProps: {
      label: 'LIGHTHOUSE PERFORMANCE',
      targetValue: 98,
      unit: '/100',
      delta: '+4.2%',
      accentColor: '#34d399',
    },
  },
  'gwd-token-input': {
    id: 'gwd-token-input',
    component: GwdTokenInput as React.ComponentType<Record<string, any>>,
    defaultProps: {
      label: 'Component Capability Tags',
      placeholder: 'Add tag and press Enter...',
      maxTags: 8,
      accentColor: '#93c5fd',
    },
  },
  'gwd-bento-frame': {
    id: 'gwd-bento-frame',
    component: GwdBentoFrame as React.ComponentType<Record<string, any>>,
    defaultProps: {
      columns: '3',
      gapDensity: 'airy',
      accentColor: '#dce6fe',
    },
  },
  'gwd-orbit-telemetry': {
    id: 'gwd-orbit-telemetry',
    component: GwdOrbitTelemetry as React.ComponentType<Record<string, any>>,
    defaultProps: {
      rings: 5,
      speed: 0.75,
      tiltDeg: 26,
      accentColor: '#93c5fd',
      satelliteCount: 6,
    },
  },
  'gwd-hero-lab': {
    id: 'gwd-hero-lab',
    component: GwdHeroLab as React.ComponentType<Record<string, any>>,
    defaultProps: {
      eyebrow: 'GWD DESIGN SYSTEM // V0.4',
      headline: 'Precision dark-first interfaces built for agentic shipping.',
      subheadline: 'Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents.',
      ctaLabel: 'Explore Originals',
      accentColor: '#93c5fd',
    },
  },
  'gwd-features-bento': {
    id: 'gwd-features-bento',
    component: GwdFeaturesBento as React.ComponentType<Record<string, any>>,
    defaultProps: {
      heading: 'Engineered for production review',
      accentColor: '#34d399',
      compact: false,
    },
  },
  'gwd-pricing-matrix': {
    id: 'gwd-pricing-matrix',
    component: GwdPricingMatrix as React.ComponentType<Record<string, any>>,
    defaultProps: {
      currency: '$',
      accentColor: '#93c5fd',
      annualDiscountPct: 20,
    },
  },
  'gwd-testimonial-rail': {
    id: 'gwd-testimonial-rail',
    component: GwdTestimonialRail as React.ComponentType<Record<string, any>>,
    defaultProps: {
      accentColor: '#34d399',
      showVerificationTag: true,
    },
  },
  'gwd-navbar-glass': {
    id: 'gwd-navbar-glass',
    component: GwdNavbarGlass as React.ComponentType<Record<string, any>>,
    defaultProps: {
      brand: 'GWD // STUDIO',
      ctaLabel: 'Get CLI',
      accentColor: '#93c5fd',
    },
  },
  'gwd-footer-studio': {
    id: 'gwd-footer-studio',
    component: GwdFooterStudio as React.ComponentType<Record<string, any>>,
    defaultProps: {
      brand: 'GoWorld.Digital Design Lab',
      accentColor: '#34d399',
      statusText: 'ALL SYSTEMS NOMINAL · WCAG AA',
    },
  },
  'gwd-dashboard-telemetry': {
    id: 'gwd-dashboard-telemetry',
    component: GwdDashboardTelemetry as React.ComponentType<Record<string, any>>,
    defaultProps: {
      accentColor: '#93c5fd',
      defaultEnv: 'production',
    },
  },
  'gwd-showcase-split': {
    id: 'gwd-showcase-split',
    component: GwdShowcaseSplit as React.ComponentType<Record<string, any>>,
    defaultProps: {
      accentColor: '#dce6fe',
    },
  },
};

export type LiveComponentId = keyof typeof LIVE_COMPONENT_REGISTRY;
