import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bot, Compass, Layers, Palette, Search, Sparkles, X } from 'lucide-react';
import type { CatalogPayload } from '../../types/catalog';
import { PRIMARY_NAV_ITEMS } from './SiteHeader';
import { StatusBadge } from '../cards/StatusBadge';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  catalog: CatalogPayload | null;
}

interface PaletteEntry {
  id: string;
  kind: 'route' | 'resource' | 'system' | 'recipe';
  title: string;
  subtitle: string;
  to: string;
  badge?: React.ReactNode;
}

export function CommandPaletteModal({ open, onClose, catalog }: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const q = query.trim().toLowerCase();

    const routeEntries: PaletteEntry[] = PRIMARY_NAV_ITEMS.map((nav) => ({
      id: `route:${nav.to}`,
      kind: 'route' as const,
      title: nav.label,
      subtitle: `Navigate to ${nav.to}`,
      to: nav.to,
    })).filter(
      (item) =>
        !q || item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q),
    );

    if (!catalog) return routeEntries;

    const resourceEntries: PaletteEntry[] = catalog.resources
      .filter((res) => {
        if (!q) return Boolean(res.featured || res.hasLivePreview);
        const hay = [
          res.id,
          res.slug,
          ...(res.aliases ?? []),
          res.name,
          res.shortDescription,
          res.category,
          res.source,
          ...res.tags,
          ...res.frameworks,
        ]
          .join(' ')
          .toLowerCase();
        return q.split(/\s+/).every((term) => hay.includes(term));
      })
      .sort((a, b) => Number(Boolean(b.hasLivePreview)) - Number(Boolean(a.hasLivePreview)))
      .slice(0, 12)
      .map((res) => ({
        id: `res:${res.id}`,
        kind: 'resource',
        title: res.name,
        subtitle: `${res.category} · ${res.source} · ${res.license}`,
        to: `/components/${encodeURIComponent(res.slug || res.id)}`,
        badge: (
          <StatusBadge
            status={res.status}
            commercialUse={res.commercialUse}
            hasLivePreview={res.hasLivePreview}
            compact
          />
        ),
      }));

    const systemEntries: PaletteEntry[] = catalog.designSystems
      .filter(
        (sys) =>
          !q ||
          sys.name.toLowerCase().includes(q) ||
          sys.description.toLowerCase().includes(q),
      )
      .slice(0, 4)
      .map((sys) => ({
        id: `sys:${sys.id}`,
        kind: 'system',
        title: sys.name,
        subtitle: `Design System · ${sys.license}`,
        to: `/design-systems?system=${encodeURIComponent(sys.id)}`,
      }));

    const recipeEntries: PaletteEntry[] = catalog.aiRecipes
      .filter(
        (rec) =>
          !q ||
          rec.title.toLowerCase().includes(q) ||
          rec.summary.toLowerCase().includes(q) ||
          rec.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .slice(0, 4)
      .map((rec) => ({
        id: `rec:${rec.id}`,
        kind: 'recipe',
        title: rec.title,
        subtitle: `AI Recipe · ${rec.category}`,
        to: `/ai-design?recipe=${encodeURIComponent(rec.id)}`,
      }));

    return q
      ? [...resourceEntries, ...systemEntries, ...recipeEntries, ...routeEntries].slice(0, 18)
      : [...routeEntries, ...resourceEntries.slice(0, 8)];
  }, [catalog, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [entries.length, query]);

  if (!open) return null;

  const handleSelect = (entry: PaletteEntry) => {
    onClose();
    navigate(entry.to);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (entries.length ? (prev + 1) % entries.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        entries.length ? (prev - 1 + entries.length) % entries.length : 0,
      );
      return;
    }
    if (e.key === 'Enter' && entries[activeIndex]) {
      e.preventDefault();
      handleSelect(entries[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick jump search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#373d4c] bg-[#111318] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#262a34] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#93c5fd]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to component, shader, block, design system, or route…"
            className="w-full bg-transparent text-sm text-[#f4f1eb] placeholder-[#6b7282] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="rounded-md p-1 text-[#9ca3b3] hover:bg-[#171a21] hover:text-[#f4f1eb]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {entries.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[#9ca3b3]">
              No matching components, systems, or sections for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul role="listbox" aria-label="Quick jump results" className="space-y-1">
              {entries.map((entry, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={entry.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(entry)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        selected
                          ? 'bg-[#1b202b] text-[#f4f1eb] ring-1 ring-[#93c5fd]/40'
                          : 'text-[#d4d8e2] hover:bg-[#171a21]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#262a34] bg-[#090a0d] text-[#93c5fd]">
                          {entry.kind === 'route' ? (
                            <Compass className="h-4 w-4" />
                          ) : entry.kind === 'system' ? (
                            <Palette className="h-4 w-4 text-amber-300" />
                          ) : entry.kind === 'recipe' ? (
                            <Bot className="h-4 w-4 text-sky-300" />
                          ) : entry.to.includes('gwd-') ? (
                            <Sparkles className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <Layers className="h-4 w-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{entry.title}</div>
                          <div className="truncate font-mono text-[11px] text-[#9ca3b3]">
                            {entry.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {entry.badge}
                        <ArrowRight className="h-3.5 w-3.5 text-[#6b7282]" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#262a34] bg-[#0d0f14] px-4 py-2 font-mono text-[10px] text-[#6b7282]">
          <span>↑↓ navigate · Enter open · Esc close</span>
          <span>GWD-Design Command Index</span>
        </div>
      </div>
    </div>
  );
}
