import './tuning.css';
import { createParamRow } from './createParamRow';
import { describeChanges } from './describeChanges';
import { flattenParams } from './flattenParams';
import type { Overrides } from './Overrides';
import { PARAM_RANGES } from './PARAM_RANGES';
import type { ParamPath } from './ParamPath';
import { toParamPath } from './toParamPath';
import type { TunedParams } from './TunedParams';

/**
 * The panel over every parameter in `params`, starting from `overrides`. Groups named in `areas`
 * start open and come first. `onChange` receives the full set of overrides after each change.
 */
export function createTuningPanel(
  params: TunedParams,
  overrides: Overrides,
  areas: readonly string[],
  context: () => string,
  onChange: (overrides: Overrides) => void,
): HTMLElement {
  const original = flattenParams(params);
  const current: Overrides = { ...overrides };
  const rows = new Map<ParamPath, (value: number | string) => void>();
  const groups: HTMLDetailsElement[] = [];

  const panel = document.createElement('aside');
  panel.className = 'tuning hud-panel';
  panel.setAttribute('aria-label', 'Tuning');
  const copy = document.createElement('button');
  const reset = document.createElement('button');
  const refresh = (): void => {
    const count = Object.keys(current).length;
    copy.textContent = `Copy changes (${count})`;
    copy.disabled = reset.disabled = count === 0;
  };

  for (const [part, partGroups] of Object.entries(params)) {
    const ranges: Record<string, Record<string, readonly [number, number, number]>> =
      PARAM_RANGES[part as keyof TunedParams];
    for (const [group, values] of Object.entries<Record<string, number | string>>(partGroups)) {
      const details = document.createElement('details');
      details.className = 'tuning__group';
      details.open = areas.includes(group);
      const summary = document.createElement('summary');
      summary.className = 'tuning__title';
      summary.textContent = group.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
      details.append(summary);
      for (const [name, value] of Object.entries(values)) {
        const path = toParamPath(part, group, name);
        const row = createParamRow(name, value, ranges[group]?.[name], (next) => {
          if (next === value) Reflect.deleteProperty(current, path);
          else current[path] = next;
          refresh();
          onChange({ ...current });
        });
        rows.set(path, row.set);
        const tuned = overrides[path];
        if (tuned !== undefined) row.set(tuned);
        details.append(row.element);
      }
      groups.push(details);
    }
  }
  groups.sort((a, b) => Number(b.open) - Number(a.open));

  for (const button of [copy, reset]) {
    button.type = 'button';
    button.className = 'tuning__button';
  }
  copy.addEventListener('click', () => {
    copy.blur();
    navigator.clipboard.writeText(describeChanges(current, original, context())).then(
      () => (copy.textContent = 'Copied'),
      () => (copy.textContent = 'Copy failed'),
    );
  });
  reset.textContent = 'Reset all';
  reset.addEventListener('click', () => {
    reset.blur();
    for (const [path, setRow] of rows) {
      Reflect.deleteProperty(current, path);
      setRow(original[path]);
    }
    refresh();
    onChange({});
  });
  refresh();
  const actions = document.createElement('div');
  actions.className = 'tuning__actions';
  actions.append(copy, reset);
  panel.append(actions, ...groups);
  return panel;
}
