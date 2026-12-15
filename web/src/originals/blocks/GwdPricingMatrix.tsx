import React, { useState } from 'react';
import { Check } from 'lucide-react';

export interface GwdPricingMatrixProps {
  currency?: string;
  accentColor?: string;
  annualDiscountPct?: number;
  reducedMotion?: boolean;
  className?: string;
}

const PLANS = [
  {
    id: 'core',
    name: 'Core Kit',
    monthly: 0,
    badge: 'MIT OPEN',
    desc: 'Cleared UI primitives & tokens for rapid prototyping.',
    perks: ['30 GWD live modules', 'Tailwind token export', 'Reduced-motion baseline'],
  },
  {
    id: 'studio',
    name: 'Studio Team',
    monthly: 49,
    badge: 'POPULAR',
    desc: 'Full design system governance, MCP context & QA gates.',
    perks: ['Everything in Core', 'Automated Lighthouse & WCAG gates', 'Team MCP catalog sync'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Lab',
    monthly: 149,
    badge: 'CUSTOM SLA',
    desc: 'Dedicated brand token pipelines and audit sign-off.',
    perks: ['Custom design systems', 'Private registry deployment', 'IP provenance attestation'],
  },
];

export const GwdPricingMatrix: React.FC<GwdPricingMatrixProps> = ({
  currency = '$',
  accentColor = '#93c5fd',
  annualDiscountPct = 20,
  reducedMotion = false,
  className = '',
}) => {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('studio');

  return (
    <section
      data-testid="gwd-pricing-matrix"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            LICENSING TIERS
          </span>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl tracking-tight">
            Transparent deployment scope
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#121621] p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className="rounded-full px-3 py-1 text-xs font-medium transition"
            style={{
              backgroundColor: !annual ? 'rgba(255,255,255,0.12)' : 'transparent',
              color: !annual ? '#ffffff' : 'rgba(255,255,255,0.6)',
            }}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className="rounded-full px-3 py-1 text-xs font-medium transition"
            style={{
              backgroundColor: annual ? 'rgba(255,255,255,0.12)' : 'transparent',
              color: annual ? accentColor : 'rgba(255,255,255,0.6)',
            }}
          >
            Annual (-{annualDiscountPct}%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          const price =
            plan.monthly === 0
              ? 0
              : annual
                ? Math.round(plan.monthly * (1 - annualDiscountPct / 100))
                : plan.monthly;
          return (
            <div
              key={plan.id}
              style={{ borderColor: isSelected ? accentColor : 'rgba(255,255,255,0.12)' }}
              className="flex flex-col justify-between rounded-xl border bg-[#111520] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  <span
                    className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px]"
                    style={{ color: isSelected ? accentColor : 'rgba(255,255,255,0.65)' }}
                  >
                    {plan.badge}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-semibold">
                    {currency}
                    {price}
                  </span>
                  <span className="text-xs text-white/50">/mo</span>
                </div>
                <p className="mt-2 text-xs text-white/65">{plan.desc}</p>
                <ul className="mt-4 space-y-2">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-xs text-white/80">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                style={{
                  backgroundColor: isSelected ? accentColor : 'rgba(255,255,255,0.06)',
                  color: isSelected ? '#090a0d' : '#f4f1eb',
                }}
                className="mt-6 w-full rounded-lg py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                {isSelected ? 'Selected Plan' : `Select ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default GwdPricingMatrix;
