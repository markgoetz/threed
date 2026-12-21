import './timeline.css';

/**
 * A slider over `steps` Snapshots, with [ and ] to step back and forward. `onStep` is called for
 * every change and returns the label to show beside the slider; the first call is for step 0.
 */
export function createTimelineSlider(steps: number, onStep: (step: number) => string): void {
  const panel = document.createElement('div');
  panel.className = 'timeline hud-panel hud-top-right';
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.className = 'timeline__slider';
  slider.min = '0';
  slider.max = String(steps - 1);
  slider.value = '0';
  slider.setAttribute('aria-label', 'Timeline');
  const label = document.createElement('span');
  const hint = document.createElement('span');
  hint.className = 'timeline__hint';
  hint.textContent = '[ ] to step';
  panel.append(slider, label, hint);
  document.body.append(panel);

  const show = (step: number): void => {
    slider.value = String(step);
    label.textContent = onStep(step);
  };
  slider.addEventListener('input', () => {
    show(Number(slider.value));
  });
  // Blurring on `input` would end a drag after its first step, so wait until release.
  slider.addEventListener('change', () => slider.blur()); // keep WASD for the camera
  window.addEventListener('keydown', (event) => {
    const delta = event.key === ']' ? 1 : event.key === '[' ? -1 : 0;
    if (delta) show(Math.min(steps - 1, Math.max(0, Number(slider.value) + delta)));
  });
  show(0);
}
