import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export interface GwdNavbarGlassProps {
  brand?: string;
  ctaLabel?: string;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const LINKS = ['Discover', 'Components', 'Effects Lab', 'Design Systems', 'Originals'];

export const GwdNavbarGlass: React.FC<GwdNavbarGlassProps> = ({
  brand = 'GWD // STUDIO',
  ctaLabel = 'Get CLI',
  accentColor = '#93c5fd',
  reducedMotion = false,
  className = '',
}) => {
  const [active, setActive] = useState('Components');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      data-testid="gwd-navbar-glass"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#080a0f] p-4 sm:p-6 text-[#f4f1eb] ${className}`}
    >
      <header className="rounded-xl border border-white/15 bg-[#121622]/85 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em]">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
            <span>{brand}</span>
          </div>

          <nav aria-label="Primary studio links" className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setActive(link)}
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
                style={{
                  backgroundColor: active === link ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: active === link ? accentColor : 'rgba(255,255,255,0.72)',
                }}
              >
                {link}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              style={{ backgroundColor: accentColor, color: '#090a0d' }}
              className="hidden sm:inline-flex rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              {ctaLabel}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex md:hidden rounded-lg border border-white/15 p-1.5 text-white/80"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation links" className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3 md:hidden">
            {LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => {
                  setActive(link);
                  setMenuOpen(false);
                }}
                className="rounded-lg px-3 py-2 text-left text-xs font-medium"
                style={{
                  backgroundColor: active === link ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: active === link ? accentColor : 'rgba(255,255,255,0.75)',
                }}
              >
                {link}
              </button>
            ))}
          </nav>
        )}
      </header>

      <p className="mt-3 font-mono text-[11px] text-white/50">
        Active route state: <span style={{ color: accentColor }}>{active}</span>
      </p>
    </div>
  );
};

export default GwdNavbarGlass;
