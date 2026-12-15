import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export interface PreviewErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string | number;
  resourceName?: string;
  onReset?: () => void;
}

interface PreviewErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class PreviewErrorBoundary extends Component<
  PreviewErrorBoundaryProps,
  PreviewErrorBoundaryState
> {
  public state: PreviewErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): PreviewErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    // Keep platform resilient while preserving diagnostic details for developers.
    if (import.meta.env.DEV) {
      console.error('[GWD Playground PreviewErrorBoundary]', error, info.componentStack);
    }
  }

  public componentDidUpdate(prevProps: PreviewErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const message =
      this.state.error?.message?.trim() ||
      'An unexpected runtime or rendering error occurred inside this preview.';

    return (
      <div
        role="alert"
        data-testid="preview-error-boundary"
        className="flex min-h-[280px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-rose-500/35 bg-[#120d11] p-6 text-center text-rose-100"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-rose-400/35 bg-rose-500/15">
          <AlertTriangle className="h-5 w-5 text-rose-300" aria-hidden="true" />
        </div>

        <div className="max-w-md space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-rose-300">
            Preview Isolated Error
          </p>
          <h3 className="text-base font-semibold text-[#f4f1eb]">
            {this.props.resourceName
              ? `${this.props.resourceName} failed to render`
              : 'Component preview failed to render'}
          </h3>
          <p className="rounded-lg border border-rose-500/20 bg-black/35 px-3 py-2 font-mono text-xs text-rose-200/90 break-words">
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={this.handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-rose-400/40 bg-[#191318] px-4 py-2 font-mono text-xs font-medium text-[#f4f1eb] transition hover:border-rose-300 hover:bg-[#231922]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
          Reset Preview
        </button>
      </div>
    );
  }
}
