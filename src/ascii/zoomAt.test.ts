import { describe, expect, it } from 'vitest';
import { zoomAt } from './zoomAt';

describe('zoomAt', () => {
  it('keeps the point under the cursor still', () => {
    const view = zoomAt({ x: 10, y: 20, cell: 4 }, 2, 50, 60);
    expect((50 - view.x) / view.cell).toBe((50 - 10) / 4);
    expect((60 - view.y) / view.cell).toBe((60 - 20) / 4);
    expect(view.cell).toBe(8);
  });

  it('stops at the zoom limits without drifting', () => {
    const view = { x: 10, y: 20, cell: 48 };
    expect(zoomAt(view, 2, 50, 60)).toEqual(view);
  });
});
