import { palette } from '../lib/palette.js';

// Tailwind class sets per accent colour (full class names so Tailwind can see them).
// Used by projects (project.accent) and by sections (SECTIONS[].color).
// `solid` is the dark shade: use it under white text or icons (the plain `bg` is too light for that).
// `hex` / `tintHex` are plain swatches for inline gradients.
export const ACCENTS = {
  brass: {
    text: 'text-brass-dark', solid: 'bg-brass-dark', light: 'text-brass-light', bg: 'bg-brass', tint: 'bg-brass-tint', border: 'border-brass',
    soft: 'bg-brass/15', ring: 'border-brass/40', chip: 'border-brass/40 bg-brass-tint text-brass-dark',
  },
  sky: {
    text: 'text-sky-dark', solid: 'bg-sky-dark', light: 'text-sky-light', bg: 'bg-sky', tint: 'bg-sky-tint', border: 'border-sky',
    soft: 'bg-sky/15', ring: 'border-sky/40', chip: 'border-sky/40 bg-sky-tint text-sky-dark',
  },
  clay: {
    text: 'text-clay-dark', solid: 'bg-clay-dark', light: 'text-clay-light', bg: 'bg-clay', tint: 'bg-clay-tint', border: 'border-clay',
    soft: 'bg-clay/15', ring: 'border-clay/40', chip: 'border-clay/40 bg-clay-tint text-clay-dark',
  },
  moss: {
    text: 'text-moss-dark', solid: 'bg-moss-dark', light: 'text-moss-light', bg: 'bg-moss', tint: 'bg-moss-tint', border: 'border-moss',
    soft: 'bg-moss/15', ring: 'border-moss/40', chip: 'border-moss/40 bg-moss-tint text-moss-dark',
  },
  violet: {
    text: 'text-violet-dark', solid: 'bg-violet-dark', light: 'text-violet-light', bg: 'bg-violet', tint: 'bg-violet-tint', border: 'border-violet',
    soft: 'bg-violet/15', ring: 'border-violet/40', chip: 'border-violet/40 bg-violet-tint text-violet-dark',
  },
  rose: {
    text: 'text-rose-dark', solid: 'bg-rose-dark', light: 'text-rose-light', bg: 'bg-rose', tint: 'bg-rose-tint', border: 'border-rose',
    soft: 'bg-rose/15', ring: 'border-rose/40', chip: 'border-rose/40 bg-rose-tint text-rose-dark',
  },
  teal: {
    text: 'text-teal-dark', solid: 'bg-teal-dark', light: 'text-teal-light', bg: 'bg-teal', tint: 'bg-teal-tint', border: 'border-teal',
    soft: 'bg-teal/15', ring: 'border-teal/40', chip: 'border-teal/40 bg-teal-tint text-teal-dark',
  },
};

// Raw swatches for inline gradients and SVG, taken from the shared palette.
for (const [name, set] of Object.entries(ACCENTS)) {
  set.hex = palette[name].DEFAULT;
  set.tintHex = palette[name].tint;
}

export const accent = (name) => ACCENTS[name] || ACCENTS.brass;
export const accentOf = (project) => accent(project.accent);

/** A fixed rotation for lists that should not all look the same. */
const ROTATION = ['sky', 'violet', 'moss', 'clay', 'rose', 'teal', 'brass'];
export const rotate = (i) => ACCENTS[ROTATION[i % ROTATION.length]];
