import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CatalogPayload, CatalogResource } from '../../types/catalog';
import { clearCatalogCache } from '../../lib/catalog';
import { PreviewErrorBoundary } from '../../components/preview/PreviewErrorBoundary';
import { LivePreviewHost } from '../../components/preview/LivePreviewHost';
import { CodePanel } from '../CodePanel';
import { ExportActions } from '../ExportActions';
import { PlaygroundEngine } from '../PlaygroundEngine';
import { ComponentDetailPage } from '../../pages/ComponentDetailPage';

vi.mock('../../originals/registry', () => {
  const MockLiveWidget = (props: Record<string, unknown>) => (
    <div
      data-testid="mock-live-widget"
      data-reduced={String(Boolean(props.reducedMotion))}
      data-speed={String(props.speed ?? '')}
      data-mode={String(props.mode ?? '')}
      data-color={String(props.accent ?? '')}
      data-label={String(props.label ?? '')}
      data-glow={String(Boolean(props.glow))}
    >
      Live: {String(props.label ?? 'Widget')}
    </div>
  );

  return {
    LIVE_COMPONENT_REGISTRY: {
      'gwd-split-text': {
        id: 'gwd-split-text',
        component: MockLiveWidget,
        defaultProps: {
          label: 'Hello GWD',
          speed: 1.5,
          mode: 'words',
          accent: '#93c5fd',
          glow: true,
        },
      },
    },
  };
});

function makeClearedResource(overrides: Partial<CatalogResource> = {}): CatalogResource {
  return {
    id: 'gwd-split-text',
    slug: 'gwd-split-text',
    aliases: ['split-text'],
    name: 'GWD Split Text',
    shortDescription: 'Animated editorial split text reveal.',
    description: 'Accessible staggered typography reveal for headlines and hero statements.',
    section: 'components',
    sections: ['components', 'originals'],
    category: 'Text Animations',
    frameworks: ['react', 'typescript', 'tailwind'],
    source: 'gwd-original',
    sourceUrl: 'https://github.com/GoWorld-Digital/GWD-Design',
    license: 'MIT',
    licenseStatus: 'Original GWD implementation',
    commercialUse: 'cleared',
    status: 'GWD_ORIGINAL',
    previewType: 'live-react',
    previewComponentId: 'gwd-split-text',
    hasLivePreview: true,
    featured: true,
    isNew: true,
    popularScore: 95,
    visualScore: 9.2,
    deslopScore: 9.5,
    dependencies: ['lucide-react'],
    tags: ['text', 'typography', 'motion'],
    install: {
      command: 'npx gwd-design add gwd-split-text',
      imports: "import { GwdSplitText } from '@/components/gwd/GwdSplitText';",
      configuration: 'Requires Tailwind CSS utility classes.',
      usage: '<GwdSplitText text="Hello GWD" />',
      requirements: ['React 18+ or 19+'],
    },
    controls: [
      {
        key: 'label',
        label: 'Text Content',
        type: 'text',
        defaultValue: 'Hello GWD',
      },
      {
        key: 'speed',
        label: 'Speed',
        type: 'range',
        defaultValue: 1.5,
        min: 0.5,
        max: 5,
        step: 0.5,
        unit: 'x',
      },
      {
        key: 'mode',
        label: 'Split Mode',
        type: 'select',
        defaultValue: 'words',
        options: [
          { label: 'Words', value: 'words' },
          { label: 'Chars', value: 'chars' },
        ],
      },
      {
        key: 'accent',
        label: 'Accent Color',
        type: 'color',
        defaultValue: '#93c5fd',
      },
      {
        key: 'glow',
        label: 'Glow Pulse',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    codeVariants: [
      {
        language: 'tsx',
        label: 'React + TS',
        filename: 'GwdSplitText.tsx',
        code: 'export function GwdSplitText() { return <div>Split</div>; }',
        verified: true,
      },
      {
        language: 'vue',
        label: 'Unverified Vue Draft',
        filename: 'GwdSplitText.vue',
        code: '<template><div>Unverified</div></template>',
        verified: false,
      },
    ],
    aiPrompt: 'Implement an accessible staggered text reveal supporting reduced motion.',
    aiContext: {
      id: 'gwd-split-text',
      name: 'GWD Split Text',
      description: 'Staggered text reveal',
      source: 'gwd-original',
      license: 'MIT',
      frameworks: ['react', 'typescript'],
      dependencies: ['lucide-react'],
      props: [
        {
          name: 'label',
          type: 'string',
          default: 'Hello GWD',
          description: 'Headline text to animate',
        },
      ],
      usage: '<GwdSplitText label="Hello GWD" />',
      limitations: ['Keep under 200 characters for optimal frame budget.'],
      accessibility: {
        reviewed: true,
        reducedMotionSupported: true,
        keyboardNavigable: true,
        notes: 'Renders accessible aria-label and disables transforms on reduced motion.',
      },
      responsiveBehaviour: 'Wraps cleanly at 375px, 768px, and 1440px viewports.',
      relatedIds: ['gwd-scramble-text'],
    },
    documentationMarkdown: '# GWD Split Text\n\nAccessible split text animation.',
    relatedIds: ['gwd-scramble-text'],
    ...overrides,
  };
}

function makeRestrictedReference(overrides: Partial<CatalogResource> = {}): CatalogResource {
  return makeClearedResource({
    id: 'ref-react-bits-split',
    slug: 'ref-react-bits-split',
    aliases: [],
    name: 'External Split Reference',
    source: 'react-bits',
    sourceUrl: 'https://github.com/sergiomonteiro-atlas/react-bits',
    license: 'MIT + Commons Clause v1.0',
    licenseStatus: 'Commons Clause prohibits component redistribution',
    commercialUse: 'restricted-no-redistribution',
    status: 'REFERENCE',
    previewType: 'reference-media',
    previewComponentId: undefined,
    previewMediaUrl: '/repo-assets/sources/design-prompts/prompts/sample/preview.png',
    hasLivePreview: false,
    controls: [],
    codeVariants: [
      {
        language: 'tsx',
        label: 'Should Not Render',
        filename: 'Hidden.tsx',
        code: 'console.log("must never show");',
        verified: true,
      },
    ],
    ...overrides,
  });
}

describe('PreviewErrorBoundary', () => {
  it('catches runtime preview crashes without crashing the host and recovers on Reset Preview', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    let shouldThrow = true;

    function VolatilePreview() {
      if (shouldThrow) {
        throw new Error('WebGL shader compilation exploded');
      }
      return <div data-testid="recovered-preview">Preview Recovered</div>;
    }

    render(
      <PreviewErrorBoundary
        resourceName="Shader Lab"
        onReset={() => {
          shouldThrow = false;
        }}
      >
        <VolatilePreview />
      </PreviewErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/WebGL shader compilation exploded/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset Preview/i }));
    expect(screen.getByTestId('recovered-preview')).toBeInTheDocument();

    spy.mockRestore();
  });
});

describe('PlaygroundEngine, ViewportFrame, ControlPanel & LivePreviewHost', () => {
  it('renders dynamic controls, updates live preview props, switches viewports, and resets defaults', () => {
    const resource = makeClearedResource();
    render(
      <MemoryRouter>
        <PlaygroundEngine resource={resource} />
      </MemoryRouter>,
    );

    const widget = screen.getByTestId('mock-live-widget');
    expect(widget).toHaveAttribute('data-speed', '1.5');
    expect(widget).toHaveAttribute('data-mode', 'words');
    expect(widget).toHaveAttribute('data-reduced', 'false');

    // Change text input
    fireEvent.change(screen.getByLabelText('Text Content'), {
      target: { value: 'Updated Headline' },
    });
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute(
      'data-label',
      'Updated Headline',
    );

    // Change range slider
    fireEvent.change(screen.getByLabelText('Speed'), { target: { value: '3' } });
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-speed', '3');

    // Change select pill
    fireEvent.click(screen.getByRole('button', { name: 'Chars' }));
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-mode', 'chars');

    // Toggle boolean switch
    fireEvent.click(screen.getByRole('switch', { name: /Glow Pulse/i }));
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-glow', 'false');

    // Switch viewport to Mobile (375px) & Reduced Motion
    fireEvent.click(screen.getByRole('button', { name: /Mobile/i }));
    expect(screen.getByTestId('viewport-frame')).toHaveAttribute('data-viewport', 'mobile');

    fireEvent.click(screen.getByRole('button', { name: /Reduced Motion/i }));
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-reduced', 'true');

    // Toggle background mode to Light Paper
    fireEvent.click(screen.getByRole('button', { name: /Light Paper/i }));
    expect(screen.getByTestId('live-preview-host')).toHaveAttribute('data-preview-bg', 'light');

    // Fullscreen toggle + Escape
    fireEvent.click(screen.getByRole('button', { name: /Open fullscreen preview/i }));
    expect(screen.getByTestId('viewport-frame')).toHaveAttribute('data-fullscreen', 'true');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByTestId('viewport-frame')).toHaveAttribute('data-fullscreen', 'false');

    // Reset all defaults via ViewportFrame Reset
    fireEvent.click(screen.getAllByRole('button', { name: /^Reset$/i })[0]);
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-label', 'Hello GWD');
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-speed', '1.5');
    expect(screen.getByTestId('mock-live-widget')).toHaveAttribute('data-reduced', 'false');
    expect(screen.getByTestId('viewport-frame')).toHaveAttribute('data-viewport', 'desktop');
  });

  it('renders sandboxed iframe-pilot and safe reference-media previews', () => {
    const pilotResource = makeClearedResource({
      id: 'ad-0001',
      name: 'High Contrast Pilot',
      previewType: 'iframe-pilot',
      pilotUrl: '/repo-assets/pilots/high-contrast-landing-page/index.html',
      controls: [],
    });

    const { rerender } = render(
      <MemoryRouter>
        <LivePreviewHost
          resource={pilotResource}
          controlValues={{}}
          reducedMotion={false}
          backgroundMode="dark"
        />
      </MemoryRouter>,
    );

    const iframe = screen.getByTitle('High Contrast Pilot sandboxed pilot preview');
    expect(iframe).toHaveAttribute('sandbox', 'allow-scripts');
    expect(iframe).toHaveAttribute(
      'src',
      '/repo-assets/pilots/high-contrast-landing-page/index.html',
    );

    const refResource = makeRestrictedReference({
      previewMediaUrl: '/repo-assets/sources/design-prompts/prompts/demo/preview.mp4',
    });

    rerender(
      <MemoryRouter>
        <LivePreviewHost
          resource={refResource}
          controlValues={{}}
          reducedMotion={false}
          backgroundMode="dark"
        />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('media-reference-preview')).toBeInTheDocument();
    expect(
      screen.getByText(/Governance Boundary: External upstream code is NOT executed/i),
    ).toBeInTheDocument();
  });
});

describe('CodePanel & ExportActions license boundaries', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
    Object.defineProperty(URL, 'createObjectURL', {
      value: vi.fn().mockReturnValue('blob:mock'),
      writable: true,
      configurable: true,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      value: vi.fn(),
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders only verified code tabs for cleared resources and enables export actions', async () => {
    const resource = makeClearedResource();
    render(
      <MemoryRouter>
        <ExportActions resource={resource} activeVariantIndex={0} />
        <CodePanel resource={resource} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('tab', { name: /React \+ TS/i })).toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: /Unverified Vue Draft/i })).not.toBeInTheDocument();

    const downloadBtn = screen.getByRole('button', { name: /Download Code/i });
    expect(downloadBtn).toBeEnabled();

    fireEvent.click(screen.getByRole('button', { name: /Copy AI Prompt/i }));
    await waitFor(() => {
      expect(screen.getByText(/Copied AI Prompt/i)).toBeInTheDocument();
    });
  });

  it('blocks code display and disables download for restricted Commons Clause references', () => {
    const restricted = makeRestrictedReference();
    render(
      <MemoryRouter>
        <ExportActions resource={restricted} />
        <CodePanel resource={restricted} />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('code-license-boundary')).toBeInTheDocument();
    expect(screen.queryByText(/must never show/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Code/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Download Code/i })).toBeDisabled();
  });
});

describe('ComponentDetailPage', () => {
  beforeEach(() => {
    clearCatalogCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearCatalogCache();
  });

  it('resolves component by alias (/components/split-text -> gwd-split-text), switches tabs, and renders related items', async () => {
    const main = makeClearedResource();
    const related = makeClearedResource({
      id: 'gwd-scramble-text',
      slug: 'gwd-scramble-text',
      aliases: ['scramble-text'],
      name: 'GWD Scramble Text',
      shortDescription: 'Glyph scramble transition.',
    });

    const payload: CatalogPayload = {
      schemaVersion: 1,
      generatedAt: '2026-12-14T00:00:00Z',
      counts: { resources: 2 },
      resources: [main, related],
      designSystems: [],
      aiRecipes: [],
      collections: [],
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => payload,
    } as Response);

    render(
      <MemoryRouter initialEntries={['/components/split-text']}>
        <Routes>
          <Route path="/components/:id" element={<ComponentDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'GWD Split Text' })).toBeInTheDocument();
    });

    // Switch to Installation tab
    fireEvent.click(screen.getByRole('tab', { name: /Installation/i }));
    expect(screen.getByTestId('installation-panel')).toBeInTheDocument();
    expect(screen.getByText(/npx gwd-design add gwd-split-text/i)).toBeInTheDocument();

    // Switch to AI Context tab
    fireEvent.click(screen.getByRole('tab', { name: /AI Context/i }));
    expect(screen.getByTestId('ai-context-panel')).toBeInTheDocument();

    // Related component grid present
    expect(screen.getByText('GWD Scramble Text')).toBeInTheDocument();
  });

  it('renders clean 404 Not Found state when component ID does not exist', async () => {
    const payload: CatalogPayload = {
      schemaVersion: 1,
      generatedAt: '2026-12-14T00:00:00Z',
      counts: { resources: 0 },
      resources: [],
      designSystems: [],
      aiRecipes: [],
      collections: [],
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => payload,
    } as Response);

    render(
      <MemoryRouter initialEntries={['/components/does-not-exist']}>
        <Routes>
          <Route path="/components/:id" element={<ComponentDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('component-not-found')).toBeInTheDocument();
    });
    expect(screen.getByText(/No component matched/i)).toBeInTheDocument();
  });
});
