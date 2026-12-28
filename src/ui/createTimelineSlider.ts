import './timeline.css';

/**
 * A slider in `panel` over `steps` Snapshots, with [ and ] to step back and forward. `onStep` is called for
 * every change and returns the label to show beside the slider; the first call is for step 0. The returned
 * function calls it again for the current step, for when the Snapshots themselves have changed.
 */
export function createTimelineSlider(
  panel: HTMLElement,
  steps: number,
  onStep: (step: number) => string,
): () => void {
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.className = 'timeline__slider';
  slider.min = '0';
  slider.max = String(steps - 1);
  slider.value = '0';
  slider.setAttribute('aria-label', 'Timeline');
  const label = document.createElement('span');
  label.className = 'timeline__label';
  const hint = document.createElement('span');
  hint.className = 'timeline__hint';
  hint.textContent = '[ ] to step';
  panel.append(label, slider, hint);

  const show = (step: number): void => {
    slider.value = String(step);
    label.textContent = onStep(step);
  };
  slider.addEventListener('input', () => {
    show(Number(slider.value));
  });
  // Blur after a pointer release so WASD keeps driving the camera, but not after arrow keys: those
  // fire `change` too, and losing focus would break keyboard stepping. Waiting for release also
  // avoids ending a drag after its first step.
  slider.addEventListener('pointerup', () => slider.blur());
  window.addEventListener('keydown', (event) => {
    const delta = event.key === ']' ? 1 : event.key === '[' ? -1 : 0;
    if (delta) show(Math.min(steps - 1, Math.max(0, Number(slider.value) + delta)));
  });
  show(0);
  return () => show(Number(slider.value));
}
