import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

export interface GwdTokenInputProps {
  label?: string;
  placeholder?: string;
  maxTags?: number;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const SUGGESTIONS = ['wcag-aa', 'canvas-2d', 'reduced-motion', 'zero-runtime'];

export const GwdTokenInput: React.FC<GwdTokenInputProps> = ({
  label = 'Component Capability Tags',
  placeholder = 'Add tag and press Enter...',
  maxTags = 8,
  accentColor = '#93c5fd',
  reducedMotion = false,
  className = '',
}) => {
  const [tags, setTags] = useState<string[]>(['dark-first', 'typescript', 'mit-cleared']);
  const [draft, setDraft] = useState('');

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
    if (!clean || tags.includes(clean) || tags.length >= maxTags) return;
    setTags((prev) => [...prev, clean]);
    setDraft('');
  };

  const removeTag = (target: string) => {
    setTags((prev) => prev.filter((item) => item !== target));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div
      data-testid="gwd-token-input"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full max-w-lg mx-auto rounded-xl border border-white/12 bg-[#0d1017] p-5 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="gwd-token-field" className="text-xs font-medium text-white/85">
          {label}
        </label>
        <span className="font-mono text-[11px] text-white/50">
          {tags.length}/{maxTags}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 rounded-lg border border-white/15 bg-[#080a0f] px-3 py-2 focus-within:border-white/40">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-xs"
            style={{ color: accentColor }}
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              aria-label={`Remove ${tag}`}
              className="rounded p-0.5 text-white/55 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          id="gwd-token-field"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length >= maxTags ? 'Limit reached' : placeholder}
          disabled={tags.length >= maxTags}
          className="min-w-[140px] flex-1 bg-transparent py-1 text-sm text-[#f4f1eb] placeholder:text-white/40 focus:outline-none"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/45 mr-1">
          Suggest:
        </span>
        {SUGGESTIONS.filter((s) => !tags.includes(s)).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => addTag(item)}
            className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white/70 transition hover:border-white/30 hover:text-white"
          >
            <Plus className="h-2.5 w-2.5" />
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GwdTokenInput;
