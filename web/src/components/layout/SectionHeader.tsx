import type { ReactNode } from 'react';

interface SectionStat {
  label: string;
  value: string | number;
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  stats?: SectionStat[];
  actions?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  description,
  stats,
  actions,
}: SectionHeaderProps) {
  return (
    <section className="border-b border-[#262a34] pb-8 pt-4">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#262a34] bg-[#111318] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#93c5fd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#93c5fd]" aria-hidden="true" />
            {eyebrow}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#f4f1eb] sm:text-4xl lg:text-5xl">
            {title}{' '}
            {accentWord && (
              <span className="font-display-serif font-normal italic text-[#dce6fe]">
                {accentWord}
              </span>
            )}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-[#9ca3b3] sm:text-base">
            {description}
          </p>

          {actions && <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>}
        </div>

        {stats && stats.length > 0 && (
          <dl className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="min-w-[110px] rounded-xl border border-[#262a34] bg-[#111318] px-4 py-3"
              >
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#6b7282]">
                  {item.label}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[#f4f1eb]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
