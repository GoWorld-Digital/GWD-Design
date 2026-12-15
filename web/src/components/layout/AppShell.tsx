import { useEffect, useState, type ReactNode } from 'react';
import type { CatalogPayload } from '../../types/catalog';
import { CommandPaletteModal } from './CommandPaletteModal';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

interface AppShellProps {
  catalog: CatalogPayload | null;
  children: ReactNode;
}

export function AppShell({ catalog, children }: AppShellProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingTarget =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (event.key === '/' && !isTypingTarget && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#f4f1eb] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#090a0d]"
      >
        Skip to main content
      </a>

      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1480px] flex-1 px-4 py-8 sm:px-6 lg:px-8"
      >
        {children}
      </main>

      <SiteFooter />

      <CommandPaletteModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        catalog={catalog}
      />
    </div>
  );
}
