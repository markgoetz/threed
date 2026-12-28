type Value = number | string;

/**
 * One parameter: a slider with an exact-value box for a number, a colour picker for a colour, and a
 * button back to `original`. `onChange` fires on every user change. The returned `set` does not fire it.
 */
export function createParamRow(
  name: string,
  original: Value,
  range: readonly [number, number, number] | undefined,
  onChange: (value: Value) => void,
): { element: HTMLElement; set: (value: Value) => void } {
  const element = document.createElement('div');
  element.className = 'tuning__row';
  const label = document.createElement('span');
  label.className = 'tuning__name';
  // camelCase reads as words in the panel.
  label.textContent = name.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

  const inputs = (typeof original === 'string' ? ['color'] : ['range', 'number']).map((type) => {
    const input = document.createElement('input');
    input.type = type;
    input.className = `tuning__${type}`;
    input.setAttribute('aria-label', `${label.textContent} ${type}`);
    if (range) [input.min, input.max, input.step] = range.map(String) as [string, string, string];
    // The box may hold a value the slider's steps and limits do not allow.
    if (type === 'number') input.step = 'any';
    input.addEventListener('input', () => {
      if (input.value === '') return;
      const value = typeof original === 'string' ? input.value : Number(input.value);
      set(value, input);
      onChange(value);
    });
    // Holding focus after a drag would let the arrow keys change the value while flying the camera.
    if (type === 'range') input.addEventListener('pointerup', () => input.blur());
    return input;
  });

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'tuning__reset';
  reset.textContent = '↺';
  reset.title = `Back to ${original}`;
  reset.setAttribute('aria-label', `Reset ${label.textContent}`);
  reset.addEventListener('click', () => {
    set(original);
    onChange(original);
    reset.blur();
  });

  const set = (value: Value, source?: HTMLInputElement): void => {
    // Rewriting the box being typed in would move the cursor.
    for (const input of inputs) if (input !== source) input.value = String(value);
    element.classList.toggle('tuning__row--changed', value !== original);
  };
  set(original);
  element.append(label, ...inputs, reset);
  return { element, set };
}
