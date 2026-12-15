import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { LIVE_COMPONENT_REGISTRY } from '../registry';
import { GwdAsciiStream } from '../flagships/GwdAsciiStream';
import { GwdNeuralField } from '../flagships/GwdNeuralField';
import { GwdPortal } from '../flagships/GwdPortal';
import { GwdParticleField } from '../flagships/GwdParticleField';
import { GwdGradientMotion } from '../flagships/GwdGradientMotion';
import { GwdInteractiveGrid } from '../flagships/GwdInteractiveGrid';
import { GwdSplitText } from '../components/GwdSplitText';
import { GwdScrambleText } from '../components/GwdScrambleText';
import { GwdCommandPalette } from '../components/GwdCommandPalette';
import { GwdTokenInput } from '../components/GwdTokenInput';
import { GwdPricingMatrix } from '../blocks/GwdPricingMatrix';

describe('GWD Originals & Live Component Registry', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('registers all 30 live interactive GWD components and blocks', () => {
    const ids = Object.keys(LIVE_COMPONENT_REGISTRY);
    expect(ids.length).toBe(30);
    expect(ids).toEqual(
      expect.arrayContaining([
        'gwd-ascii-stream',
        'gwd-neural-field',
        'gwd-portal',
        'gwd-particle-field',
        'gwd-gradient-motion',
        'gwd-interactive-grid',
        'gwd-split-text',
        'gwd-orbit-telemetry',
        'gwd-hero-lab',
        'gwd-showcase-split',
      ]),
    );
  });

  it.each(Object.entries(LIVE_COMPONENT_REGISTRY))(
    'mounts registry entry %s cleanly with defaultProps and reducedMotion',
    (id, entry) => {
      expect(entry.id).toBe(id);
      const Component = entry.component;
      const { unmount } = render(<Component {...entry.defaultProps} reducedMotion={true} />);
      expect(screen.getByTestId(id)).toBeInTheDocument();
      expect(screen.getByTestId(id)).toHaveAttribute('data-reduced-motion', 'true');
      unmount();
    },
  );

  it('renders all 6 Flagship GWD Originals and responds to prop updates & reducedMotion', () => {
    const { rerender } = render(<GwdAsciiStream charset="binary" speed={2} reducedMotion={false} />);
    expect(screen.getByTestId('gwd-ascii-stream')).toHaveAttribute('data-reduced-motion', 'false');
    expect(screen.getByText(/binary/i)).toBeInTheDocument();

    rerender(<GwdAsciiStream charset="matrix" speed={0.5} reducedMotion={true} />);
    expect(screen.getByTestId('gwd-ascii-stream')).toHaveAttribute('data-reduced-motion', 'true');
    expect(screen.getByText(/STATIC REDUCED MOTION/i)).toBeInTheDocument();

    render(<GwdNeuralField nodeCount={32} reducedMotion={true} />);
    expect(screen.getByText(/32 NODES/i)).toBeInTheDocument();

    render(<GwdPortal geometry="hex" reducedMotion={true} />);
    expect(screen.getByText(/hex/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Enter Portal/i }));
    expect(screen.getByRole('button', { name: /Exit Portal Dive/i })).toBeInTheDocument();

    render(<GwdParticleField particleCount={60} pointerMode="orbit" reducedMotion={true} />);
    expect(screen.getByText(/60 PARTICLES/i)).toBeInTheDocument();

    render(<GwdGradientMotion palette="emerald-telemetry" reducedMotion={true} />);
    expect(screen.getByText(/emerald-telemetry/i)).toBeInTheDocument();

    render(<GwdInteractiveGrid spacing={40} reducedMotion={true} />);
    expect(screen.getByText(/40PX/i)).toBeInTheDocument();
  });

  it('supports interactive text, UI, form, and page block behaviors', () => {
    render(<GwdSplitText text="Verified GWD Copy" splitBy="words" reducedMotion={true} />);
    expect(screen.getByLabelText('Verified GWD Copy')).toBeInTheDocument();

    render(<GwdScrambleText text="ONLINE" reducedMotion={true} />);
    expect(screen.getByText('ONLINE')).toBeInTheDocument();

    render(<GwdCommandPalette reducedMotion={true} />);
    const searchInput = screen.getByLabelText('Filter commands');
    fireEvent.change(searchInput, { target: { value: 'Neural' } });
    expect(screen.getByText(/Open Neural Field Lab/i)).toBeInTheDocument();

    render(<GwdTokenInput reducedMotion={true} />);
    const tokenInput = screen.getByLabelText('Component Capability Tags');
    fireEvent.change(tokenInput, { target: { value: 'aria-verified' } });
    fireEvent.keyDown(tokenInput, { key: 'Enter' });
    expect(screen.getByText('aria-verified')).toBeInTheDocument();

    render(<GwdPricingMatrix annualDiscountPct={25} reducedMotion={true} />);
    fireEvent.click(screen.getByRole('button', { name: /Monthly/i }));
    expect(screen.getByText('$49')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Annual/i }));
    expect(screen.getByText('$37')).toBeInTheDocument();
  });
});
