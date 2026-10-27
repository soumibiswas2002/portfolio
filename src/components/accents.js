// Tailwind class sets for each project accent (full class names so Tailwind can see them).
export const ACCENTS = {
  burnt: { text: 'text-burnt', bg: 'bg-burnt', tint: 'bg-burnt-tint', border: 'border-burnt', groupHoverText: 'group-hover:text-burnt' },
  sage: { text: 'text-sage', bg: 'bg-sage', tint: 'bg-sage-tint', border: 'border-sage', groupHoverText: 'group-hover:text-sage' },
  peri: { text: 'text-peri', bg: 'bg-peri', tint: 'bg-peri-tint', border: 'border-peri', groupHoverText: 'group-hover:text-peri' },
};

export const accentOf = (project) => ACCENTS[project.accent] || ACCENTS.burnt;
