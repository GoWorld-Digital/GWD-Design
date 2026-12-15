import { Link } from 'react-router-dom';
import { Bot, ShieldCheck } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from './SiteHeader';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#262a34] bg-[#090a0d]/95">
      <div className="mx-auto max-w-[1480px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded border border-white/15 bg-[#f4f1eb] font-mono text-xs font-bold text-[#090a0d]">
                G
              </span>
              <span className="text-sm font-semibold tracking-tight text-[#f4f1eb]">
                GWD-Design
              </span>
              <span className="rounded border border-[#262a34] bg-[#111318] px-2 py-0.5 font-mono text-[10px] text-[#9ca3b3]">
                Discover. Design. Build.
              </span>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#9ca3b3]">
              GoWorld.Digital&apos;s visual design engineering laboratory, interactive playground,
              design system token index, and AI-ready component registry.
            </p>

            <div className="flex items-start gap-2 rounded-lg border border-[#262a34] bg-[#111318] p-3 text-[11px] text-[#9ca3b3]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong className="text-[#f4f1eb]">IP &amp; License Firewall:</strong> GWD Originals
                are 100% original GoWorld.Digital code under{' '}
                <code className="font-mono text-emerald-300">Apache-2.0 + Commons Clause v1.0</code>{' '}
                (free for own products &amp; client builds; no standalone catalog resale). Upstream{' '}
                <code className="font-mono text-[#dce6fe]">design-prompts</code> specs are CC0-1.0
                with reference-only media. External Commons Clause repositories are strictly{' '}
                <strong className="text-rose-200">REFERENCE · Link-Only</strong>.
              </span>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-[#6b7282]">
              Platform Sections
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#9ca3b3] transition hover:text-[#dce6fe] hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-[#6b7282]">
              AI Engine Endpoints
            </h2>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#dce6fe] hover:underline"
                >
                  <Bot className="h-3.5 w-3.5 text-[#93c5fd]" />
                  /llms.txt
                </a>
              </li>
              <li>
                <a
                  href="/llms-full.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#9ca3b3] hover:text-[#dce6fe] hover:underline"
                >
                  /llms-full.txt
                </a>
              </li>
              <li>
                <a
                  href="/data/catalog.json"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#9ca3b3] hover:text-[#dce6fe] hover:underline"
                >
                  /data/catalog.json
                </a>
              </li>
              <li>
                <Link to="/ai-design" className="text-[#9ca3b3] hover:text-[#dce6fe] hover:underline">
                  MCP &amp; Agent Integration Guide →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
