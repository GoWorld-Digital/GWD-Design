import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { CatalogResource, PlaygroundControl } from '../types/catalog';

export interface ControlPanelProps {
  controls: PlaygroundControl[];
  values: Record<string, string | number | boolean>;
  onChange: (key: string, value: string | number | boolean) => void;
  onReset: () => void;
  resource?: CatalogResource;
}

function isHexColor(val: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val.trim());
}

function normalizeColorPickerValue(val: string): string {
  const trimmed = val.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return '#93c5fd';
}

export function ControlPanel({
  controls,
  values,
  onChange,
  onReset,
  resource,
}: ControlPanelProps) {
  const hasChanges = controls.some((ctrl) => values[ctrl.key] !== ctrl.defaultValue);

  return (
    <aside
      data-testid="control-panel"
      aria-label="Live component controls"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-[#262a34] bg-[#111318]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#262a34] bg-[#14171f] px-4 py-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#93c5fd]" aria-hidden="true" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f1eb]">
            Playground Controls
          </h2>
        </div>

        {controls.length > 0 && (
          <button
            type="button"
            onClick={onReset}
            disabled={!hasChanges}
            className="inline-flex items-center gap-1 rounded border border-[#262a34] bg-[#0b0d12] px-2 py-1 font-mono text-[10px] text-[#9ca3b3] transition hover:border-[#373d4c] hover:text-[#f4f1eb] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      {controls.length === 0 ? (
        <div className="flex flex-1 flex-col justify-between gap-4 p-4 text-xs text-[#9ca3b3]">
          <div className="space-y-2 rounded-lg border border-dashed border-[#262a34] bg-[#0b0d12] p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#dce6fe]">
              {resource?.previewType === 'iframe-pilot'
                ? 'Interactive Controls Inside Pilot'
                : 'Static Reference Specification'}
            </p>
            <p className="leading-relaxed">
              {resource?.previewType === 'iframe-pilot'
                ? 'Interact directly with the controls rendered inside the sandboxed HTML pilot frame on the left.'
                : 'This catalog entry has no live React control bindings. Use the Viewport Switcher, AI Instructions, and Documentation tabs to inspect or adapt it.'}
            </p>
          </div>

          {resource && (
            <dl className="space-y-2 rounded-lg border border-[#262a34] bg-[#0d1016] p-3.5 font-mono text-[11px]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#6b7282]">Preview Type</dt>
                <dd className="text-[#dce6fe]">{resource.previewType}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6b7282]">Status</dt>
                <dd className="text-[#dce6fe]">{resource.status}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#6b7282]">Commercial Use</dt>
                <dd className="text-[#dce6fe]">{resource.commercialUse}</dd>
              </div>
            </dl>
          )}
        </div>
      ) : (
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {controls.map((control) => {
            const currentValue = values[control.key] ?? control.defaultValue;
            const inputId = `gwd-ctrl-${control.key}`;

            return (
              <div
                key={control.key}
                className="space-y-2 rounded-lg border border-[#222630] bg-[#0d1016] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={inputId}
                    className="text-xs font-medium text-[#f4f1eb]"
                  >
                    {control.label}
                  </label>

                  {control.type === 'range' && (
                    <span className="rounded border border-[#262a34] bg-[#171a21] px-2 py-0.5 font-mono text-[11px] text-[#dce6fe]">
                      {String(currentValue)}
                      {control.unit ?? ''}
                    </span>
                  )}

                  {control.type === 'color' && (
                    <span className="font-mono text-[11px] uppercase text-[#9ca3b3]">
                      {String(currentValue)}
                    </span>
                  )}
                </div>

                {control.type === 'range' && (
                  <div className="space-y-1">
                    <input
                      id={inputId}
                      type="range"
                      min={control.min ?? 0}
                      max={control.max ?? 100}
                      step={control.step ?? 1}
                      value={Number(currentValue)}
                      onChange={(e) => onChange(control.key, Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-[#93c5fd]"
                    />
                    <div className="flex justify-between font-mono text-[10px] text-[#6b7282]">
                      <span>
                        {control.min ?? 0}
                        {control.unit ?? ''}
                      </span>
                      <span>
                        {control.max ?? 100}
                        {control.unit ?? ''}
                      </span>
                    </div>
                  </div>
                )}

                {control.type === 'select' && (
                  <>
                    {(control.options?.length ?? 0) <= 4 ? (
                      <div
                        id={inputId}
                        role="group"
                        aria-label={control.label}
                        className="flex flex-wrap gap-1.5"
                      >
                        {(control.options ?? []).map((opt) => {
                          const active = String(currentValue) === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() => onChange(control.key, opt.value)}
                              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                                active
                                  ? 'border-[#93c5fd]/60 bg-[#93c5fd]/15 text-[#dce6fe]'
                                  : 'border-[#262a34] bg-[#111318] text-[#9ca3b3] hover:border-[#373d4c] hover:text-[#f4f1eb]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <select
                        id={inputId}
                        value={String(currentValue)}
                        onChange={(e) => onChange(control.key, e.target.value)}
                        className="w-full rounded-lg border border-[#262a34] bg-[#111318] px-2.5 py-1.5 font-mono text-xs text-[#f4f1eb]"
                      >
                        {(control.options ?? []).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </>
                )}

                {control.type === 'color' && (
                  <div className="flex items-center gap-2">
                    <input
                      id={inputId}
                      type="color"
                      aria-label={`${control.label} color picker`}
                      value={normalizeColorPickerValue(String(currentValue))}
                      onChange={(e) => onChange(control.key, e.target.value)}
                      className="h-8 w-10 shrink-0 cursor-pointer rounded border border-[#262a34] bg-transparent p-0.5"
                    />
                    <input
                      type="text"
                      aria-label={`${control.label} hex value`}
                      value={String(currentValue)}
                      onChange={(e) => {
                        const next = e.target.value;
                        onChange(control.key, next);
                      }}
                      onBlur={(e) => {
                        if (!isHexColor(e.target.value)) {
                          onChange(control.key, control.defaultValue);
                        }
                      }}
                      className="w-full rounded-md border border-[#262a34] bg-[#111318] px-2.5 py-1 font-mono text-xs uppercase text-[#f4f1eb]"
                    />
                  </div>
                )}

                {control.type === 'boolean' && (
                  <button
                    id={inputId}
                    type="button"
                    role="switch"
                    aria-checked={Boolean(currentValue)}
                    onClick={() => onChange(control.key, !Boolean(currentValue))}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      Boolean(currentValue)
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                        : 'border-[#262a34] bg-[#111318] text-[#9ca3b3]'
                    }`}
                  >
                    <span>{Boolean(currentValue) ? 'Enabled' : 'Disabled'}</span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition ${
                        Boolean(currentValue) ? 'bg-emerald-400' : 'bg-[#2f3545]'
                      }`}
                    >
                      <span
                        className={`h-3 w-3 rounded-full bg-[#090a0d] transition-transform ${
                          Boolean(currentValue) ? 'translate-x-3' : 'translate-x-0'
                        }`}
                      />
                    </span>
                  </button>
                )}

                {control.type === 'text' && (
                  <input
                    id={inputId}
                    type="text"
                    value={String(currentValue ?? '')}
                    onChange={(e) => onChange(control.key, e.target.value)}
                    className="w-full rounded-lg border border-[#262a34] bg-[#111318] px-2.5 py-1.5 font-mono text-xs text-[#f4f1eb]"
                  />
                )}

                {control.description && (
                  <p className="text-[11px] leading-snug text-[#6b7282]">
                    {control.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}
