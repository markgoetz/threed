/** The value below which a `fraction` (0 to 1) of `values` fall. */
export function quantile(values: Float32Array, fraction: number): number {
  const sorted = values.slice().sort();
  return sorted[Math.floor(fraction * (sorted.length - 1))] ?? 0;
}
