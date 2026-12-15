import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bot, Command, Menu, Search, Sparkles, X } from 'lucide-react';

export interface PrimaryNavItem {
  label: string;
  to: string;
  end?: boolean;
  highlight?: boolean;
}

export const PRIMARY_NAV_ITEMS: readonly PrimaryNavItem[] = [
  { label: 'Discover', to: '/', end: true },
  { label: 'Components', to: '/components' },
  { label: 'Backgrounds', to: '/backgrounds' },
  { label: 'Blocks', to: '/blocks' },
  { label: 'Design Systems', to: '/design-systems' },
  { label: 'AI Design', to: '/ai-design' },
  { label: 'GWD Originals', to: '/originals', highlight: true },
];

interface SiteHeaderProps {
  onOpenSearch: () => void;
}

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#262a34] bg-[#090a0d]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="group flex items-center gap-2.5 text-[#f4f1eb]"
            aria-label="GWD-Design Home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-md border border-white/15 bg-[#f4f1eb] font-mono text-sm font-bold tracking-tighter text-[#090a0d] transition group-hover:bg-[#dce6fe]">
              G
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight">GWD-DESIGN</span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#6b7282]">
                GOWORLD.DIGITAL LAB
              </span>
            </span>
          </Link>

          <nav aria-label="Primary sections" className="hidden items-center gap-1 xl:flex">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#171a21] text-[#f4f1eb] ring-1 ring-[#373d4c]'
                      : item.highlight
                        ? 'text-emerald-300/90 hover:bg-emerald-500/10 hover:text-emerald-200'
                        : 'text-[#9ca3b3] hover:bg-[#111318] hover:text-[#f4f1eb]'
                  }`
                }
              >
                {item.highlight && <Sparkles className="h-3 w-3 text-emerald-400" />}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-[#262a34] bg-[#111318] px-3 py-1.5 text-xs text-[#9ca3b3] transition hover:border-[#373d4c] hover:text-[#f4f1eb]"
            aria-label="Open quick jump search (Ctrl+K or Cmd+K)"
          >
            <Search className="h-3.5 w-3.5 text-[#93c5fd]" />
            <span className="hidden sm:inline">Quick jump…</span>
            <kbd className="hidden items-center gap-0.5 rounded border border-[#262a34] bg-[#090a0d] px-1.5 py-0.5 font-mono text-[10px] text-[#9ca3b3] md:inline-flex">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#111318] px-2.5 py-1.5 font-mono text-[11px] text-[#dce6fe] transition hover:border-[#93c5fd]/50 sm:inline-flex"
            title="Open machine-readable llms.txt index"
          >
            <Bot className="h-3.5 w-3.5 text-[#93c5fd]" />
            llms.txt
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="gwd-mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-lg border border-[#262a34] bg-[#111318] p-2 text-[#f4f1eb] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="gwd-mobile-nav"
          aria-label="Mobile sections"
          className="border-t border-[#262a34] bg-[#0d0f14] px-4 py-3 xl:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    isActive
                      ? 'border-[#93c5fd]/40 bg-[#171a21] text-[#f4f1eb]'
                      : 'border-[#262a34] bg-[#111318] text-[#9ca3b3] hover:text-[#f4f1eb]'
                  }`
                }
              >
                {item.highlight && <Sparkles className="h-3 w-3 text-emerald-400" />}
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
