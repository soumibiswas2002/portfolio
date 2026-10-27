// Tailwind class sets per project accent (full class names so Tailwind can see them).
// `key` is the metal colour of the project's key in the hero key ring.
export const ACCENTS = {
  brass: { text: 'text-brass-dark', bg: 'bg-brass', tint: 'bg-brass-tint', border: 'border-brass', key: '#D9B45C', keyEdge: '#9C7A2E' },
  sky: { text: 'text-sky-dark', bg: 'bg-sky', tint: 'bg-sky-tint', border: 'border-sky', key: '#C3CFD5', keyEdge: '#7E929C' },
  clay: { text: 'text-clay-dark', bg: 'bg-clay', tint: 'bg-clay-tint', border: 'border-clay', key: '#CC8565', keyEdge: '#93533A' },
  moss: { text: 'text-moss-dark', bg: 'bg-moss', tint: 'bg-moss-tint', border: 'border-moss', key: '#9DBB98', keyEdge: '#5E7F5A' },
};

export const accentOf = (project) => ACCENTS[project.accent] || ACCENTS.brass;
