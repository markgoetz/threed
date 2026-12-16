import type { MinQueue } from './MinQueue';

type Entry = { item: number; priority: number; order: number };

const before = (a: Entry, b: Entry): boolean =>
  a.priority < b.priority || (a.priority === b.priority && a.order < b.order);

/** A binary heap. */
export function createMinQueue(): MinQueue {
  const heap: Entry[] = [];
  let order = 0;

  return {
    push(item, priority) {
      const entry = { item, priority, order: order++ };
      let i = heap.length;
      while (i > 0) {
        const up = (i - 1) >> 1;
        const parent = heap[up];
        if (!parent || !before(entry, parent)) break;
        heap[i] = parent;
        i = up;
      }
      heap[i] = entry;
    },
    pop() {
      const top = heap[0];
      const last = heap.pop();
      if (!top || !last || heap.length === 0) return top?.item;
      let i = 0;
      for (;;) {
        let child = i * 2 + 1;
        const left = heap[child];
        const right = heap[child + 1];
        if (left && right && before(right, left)) child++;
        const next = heap[child];
        if (!next || !before(next, last)) break;
        heap[i] = next;
        i = child;
      }
      heap[i] = last;
      return top.item;
    },
  };
}
