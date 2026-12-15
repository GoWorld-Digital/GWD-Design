import React, { useEffect, useMemo, useState } from 'react';
import { Command, CornerDownLeft, Search } from 'lucide-react';

export interface GwdCommandPaletteProps {
  placeholder?: string;
  accentColor?: string;
  showShortcutBadge?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const COMMANDS = [
  { id: 'cmd-1', group: 'Components', label: 'Inspect GWD ASCII Stream', shortcut: 'G A' },
  { id: 'cmd-2', group: 'Components', label: 'Open Neural Field Lab', shortcut: 'G N' },
  { id: 'cmd-3', group: 'Tokens', label: 'Copy GWD Core Dark Palette', shortcut: 'C P' },
  { id: 'cmd-4', group: 'AI Engine', label: 'Export llms-full.txt Context', shortcut: 'E L' },
  { id: 'cmd-5', group: 'Verification', label: 'Toggle Reduced Motion Preview', shortcut: 'T R' },
];

export const GwdCommandPalette: React.FC<GwdCommandPaletteProps> = ({
  placeholder = 'Jump to component, token, or AI recipe...',
  accentColor = '#93c5fd',
  showShortcutBadge = true,
  reducedMotion,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (matches.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = matches[activeIdx];
      if (item) setSelected(item.label);
    }
  };

  return (
    <div
      data-testid="gwd-command-palette"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`w-full max-w-xl mx-auto overflow-hidden rounded-xl border border-white/15 bg-[#0e1118] text-[#f4f1eb] shadow-2xl ${className}`}
    >
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-white/50" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Filter commands"
          className="w-full bg-transparent text-sm text-[#f4f1eb] placeholder:text-white/40 focus:outline-none"
        />
        {showShortcutBadge && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/65">
            <Command className="h-3 w-3" />K
          </span>
        )}
      </div>

      <ul role="listbox" aria-label="Command palette options" className="divide-y divide-white/5 p-1.5">
        {matches.length === 0 ? (
          <li className="px-3 py-6 text-center text-xs font-mono text-white/50">
            No matching commands for &ldquo;{query}&rdquo;
          </li>
        ) : (
          matches.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx);
                    setSelected(item.label);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition"
                  style={{
                    backgroundColor: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                  }}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: active ? accentColor : 'rgba(255,255,255,0.2)' }}
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-white/50">
                    <span className="hidden sm:inline">{item.group}</span>
                    <kbd className="rounded border border-white/10 bg-black/40 px-1.5 py-0.5 text-[10px]">
                      {item.shortcut}
                    </kbd>
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>

      <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-4 py-2 font-mono text-[11px] text-white/55">
        <span>{selected ? `Executed: ${selected}` : 'Use ↑↓ and Enter'}</span>
        <span className="inline-flex items-center gap-1">
          <CornerDownLeft className="h-3 w-3" /> Select
        </span>
      </div>
    </div>
  );
};

export default GwdCommandPalette;
