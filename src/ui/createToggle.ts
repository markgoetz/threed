import './toggle.css';

/**
 * Fills `root` with one button per option, exactly one of them pressed. Clicking another option
 * calls `onSelect`. The returned function presses an option without calling it, for changes that
 * come from elsewhere, such as a keyboard shortcut.
 */
export function createToggle<T extends string>(
  root: HTMLElement,
  options: ReadonlyArray<{ value: T; label: string }>,
  onSelect: (value: T) => void,
): (value: T) => void {
  root.classList.add('toggle', 'hud-panel');
  let selected = options[0]?.value;
  const buttons = options.map(({ value, label }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toggle__button';
    button.textContent = label;
    // Focus would let Space, which flies the camera up, press the button as well.
    button.addEventListener('mousedown', (e) => e.preventDefault());
    button.addEventListener('click', () => {
      if (value === selected) return;
      select(value);
      onSelect(value);
    });
    root.append(button);
    return { value, button };
  });

  const select = (next: T): void => {
    selected = next;
    for (const { value, button } of buttons) button.setAttribute('aria-pressed', String(value === next));
  };
  if (selected !== undefined) select(selected);
  return select;
}
