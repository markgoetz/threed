/** TEMPORARY: a slider over the Snapshots, until the real Timeline control exists. `onStep` returns the label to show. [ and ] step back and forward. */
export function createTempTimelineControl(steps: number, onStep: (step: number) => string): void {
  const panel = document.createElement('div');
  panel.style.cssText =
    'position:fixed;top:8px;right:8px;color:#fff;font:12px monospace;text-shadow:0 0 3px #000;display:flex;gap:6px;align-items:center';
  const label = document.createElement('span');
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = String(steps - 1);
  slider.value = '0';
  panel.append(slider, label);
  document.body.append(panel);

  const show = (step: number): void => {
    slider.value = String(step);
    label.textContent = onStep(step);
  };
  slider.addEventListener('input', () => {
    show(Number(slider.value));
    slider.blur(); // keep WASD for the camera
  });
  window.addEventListener('keydown', (event) => {
    const delta = event.key === ']' ? 1 : event.key === '[' ? -1 : 0;
    if (delta) show(Math.min(steps - 1, Math.max(0, Number(slider.value) + delta)));
  });
  show(0);
}
