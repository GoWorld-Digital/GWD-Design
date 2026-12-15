import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export interface GwdFooterStudioProps {
  brand?: string;
  accentColor?: string;
  statusText?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdFooterStudio: React.FC<GwdFooterStudioProps> = ({
  brand = 'GoWorld.Digital Design Lab',
  accentColor = '#34d399',
  statusText = 'ALL SYSTEMS NOMINAL · WCAG AA',
  reducedMotion = false,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer
      data-testid="gwd-footer-studio"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em]">
            {brand}
          </div>
          <p className="text-xs leading-relaxed text-white/60">
            Curated visual engineering catalog, design tokens, and agent-ready component specifications.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
            <span>{statusText}</span>
          </div>
        </div>

        <div className="md:col-span-3 grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">Catalog</div>
            <ul className="space-y-1.5 text-white/70">
              <li>Originals</li>
              <li>Effects Lab</li>
              <li>Page Blocks</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">AI Engine</div>
            <ul className="space-y-1.5 text-white/70">
              <li>llms.txt</li>
              <li>MCP Server</li>
              <li>Tokens JSON</li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
            Release Dispatch
          </div>
          {subscribed ? (
            <div
              role="status"
              className="mt-2.5 flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 p-3 text-xs"
              style={{ color: accentColor }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Subscribed {email} for GWD changelog notes.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-2.5 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architect@goworld.digital"
                aria-label="Email address for changelog"
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#121622] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                style={{ backgroundColor: accentColor, color: '#090a0d' }}
                className="inline-flex shrink-0 items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
};

export default GwdFooterStudio;
