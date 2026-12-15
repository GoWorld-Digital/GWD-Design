import React, { useState } from 'react';
import { Activity, Server } from 'lucide-react';

export interface GwdDashboardTelemetryProps {
  accentColor?: string;
  defaultEnv?: 'production' | 'staging';
  reducedMotion?: boolean;
  className?: string;
}

const ENV_DATA = {
  production: {
    latency: '14ms',
    uptime: '99.98%',
    throughput: [38, 44, 49, 52, 60, 58, 67, 74],
    events: ['catalog.json built cleanly', 'WCAG AA check passed', 'MCP schema synced'],
  },
  staging: {
    latency: '21ms',
    uptime: '99.91%',
    throughput: [24, 31, 29, 36, 42, 40, 48, 53],
    events: ['Preview Vite build ready', '30 live modules registered', 'Vitest suite passed'],
  },
};

export const GwdDashboardTelemetry: React.FC<GwdDashboardTelemetryProps> = ({
  accentColor = '#93c5fd',
  defaultEnv = 'production',
  reducedMotion = false,
  className = '',
}) => {
  const [env, setEnv] = useState<'production' | 'staging'>(defaultEnv);
  const data = ENV_DATA[env];

  const pathPoints = data.throughput
    .map((v, i) => `${(i / (data.throughput.length - 1)) * 280},${72 - ((v - 15) / 70) * 60}`)
    .join(' ');

  return (
    <section
      data-testid="gwd-dashboard-telemetry"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-5 sm:p-7 text-[#f4f1eb] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]">
          <Activity className="h-4 w-4" style={{ color: accentColor }} />
          <span>GWD TELEMETRY CONSOLE</span>
        </div>

        <div className="flex rounded-lg border border-white/15 bg-[#121622] p-0.5">
          {(['production', 'staging'] as const).map((target) => (
            <button
              key={target}
              type="button"
              onClick={() => setEnv(target)}
              className="rounded-md px-3 py-1 font-mono text-[11px] uppercase transition"
              style={{
                backgroundColor: env === target ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: env === target ? accentColor : 'rgba(255,255,255,0.55)',
              }}
            >
              {target}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7 rounded-xl border border-white/10 bg-[#10141e] p-4">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span>Throughput index</span>
            <span className="font-mono" style={{ color: accentColor }}>
              P95 {data.latency} · {data.uptime}
            </span>
          </div>
          <svg viewBox="0 0 280 76" className="mt-3 h-24 w-full" aria-hidden="true">
            <polyline
              fill="none"
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={pathPoints}
            />
          </svg>
        </div>

        <div className="md:col-span-5 rounded-xl border border-white/10 bg-[#10141e] p-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase text-white/55">
            <Server className="h-3.5 w-3.5" style={{ color: accentColor }} />
            Recent Pipeline Events
          </div>
          <ul className="mt-3 space-y-2">
            {data.events.map((evt) => (
              <li
                key={evt}
                className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 font-mono text-[11px] text-white/80"
              >
                {evt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default GwdDashboardTelemetry;
