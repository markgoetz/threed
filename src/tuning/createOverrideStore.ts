import type { Overrides } from './Overrides';

const KEY = 'tuning.overrides';

/** Overrides kept for this browser tab, so they survive the reload that follows an edit to the source. */
export function createOverrideStore(): { load: () => Overrides; save: (overrides: Overrides) => void } {
  return {
    load: () => {
      const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
      if (typeof saved !== 'object' || saved === null) return {};
      return Object.fromEntries(
        Object.entries(saved).filter(([, value]) => typeof value === 'number' || typeof value === 'string'),
      );
    },
    save: (overrides) => sessionStorage.setItem(KEY, JSON.stringify(overrides)),
  };
}
