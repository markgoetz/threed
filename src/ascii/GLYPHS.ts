import type { Glyph } from './Glyph';
import type { GlyphKey } from './GlyphKey';

/** In legend order. A new Terrain type or Structure kind fails the typecheck until it is added. */
export const GLYPHS: Record<GlyphKey, Glyph> = {
  water: { char: '~', color: '#3d7fb0', label: 'water' },
  river: { char: '≈', color: '#6cc0f0', label: 'river' },
  shore: { char: ':', color: '#d8c690', label: 'shore' },
  plain: { char: '.', color: '#c6e68a', label: 'plain', tint: 0.45 },
  hill: { char: 'n', color: '#b0a453', label: 'hill' },
  mountain: { char: '^', color: '#b9b4ae', label: 'mountain' },
  forest: { char: '♣', color: '#4f9447', label: 'forest' },
  road: { char: '+', color: '#c89b6d', label: 'road' },
  rail: { char: '#', color: '#e4e4ee', label: 'rail' },
  house: { char: 'H', color: '#ff8a65', label: 'house' },
  farm: { char: '"', color: '#ffe14d', label: 'farm' },
  market: { char: 'M', color: '#ff6ad5', label: 'market' },
  tradingPost: { char: 'T', color: '#ffab2e', label: 'trading post' },
  port: { char: 'P', color: '#5ef2e0', label: 'port' },
  well: { char: 'o', color: '#ffffff', label: 'well' },
  sewer: { char: 'U', color: '#c39bff', label: 'sewer' },
  park: { char: '♠', color: '#7dff6b', label: 'park' },
};
