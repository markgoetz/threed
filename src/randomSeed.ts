/** Generates a short random seed. Lives outside src/core because it is non-deterministic by design. */
export function randomSeed(): string {
  const bytes = crypto.getRandomValues(new Uint32Array(2));
  return Array.from(bytes, (n) => n.toString(36)).join('').slice(0, 10);
}
