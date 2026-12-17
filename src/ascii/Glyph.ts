/** How the ASCII view draws one kind of thing, and what the legend calls it. */
export type Glyph = {
  char: string;
  color: string;
  label: string;
  /** Strength of `color` behind the glyph, to set one kind of ground apart. */
  tint?: number;
};
