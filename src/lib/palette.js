// The one source of colour values. tailwind.config.js builds its theme from
// this, and components that need a raw hex (inline gradients, SVG) read it here.

export const palette = {
  // Neutrals: a warm paper light side and a deep petrol (blue-green) dark side.
  cream: '#F6F4EF',
  paper: '#FFFEFC',
  line: '#E4E1D9',
  ink: { DEFAULT: '#13201F', soft: '#43504F', muted: '#5A6766' },
  night: { 950: '#061012', 900: '#0A171A', 800: '#112226', 700: '#1C3236' },
  // Accents: one per project / section. `dark` carries white text, `light` reads on night.
  brass: { DEFAULT: '#E0A526', light: '#F2C960', dark: '#8A5A00', tint: '#FBEFD2' },
  clay: { DEFAULT: '#EC6A4C', light: '#F6A28C', dark: '#B53F24', tint: '#FDE6DE' },
  moss: { DEFAULT: '#24A36E', light: '#7DD8AF', dark: '#11704A', tint: '#DCF3E7' },
  sky: { DEFAULT: '#3D7BE0', light: '#93B6F2', dark: '#2152A8', tint: '#E3ECFC' },
  violet: { DEFAULT: '#7C5CDB', light: '#B9A5F2', dark: '#5435AE', tint: '#ECE6FB' },
  rose: { DEFAULT: '#DC4C82', light: '#F09ABD', dark: '#A3245A', tint: '#FCE4EE' },
  teal: { DEFAULT: '#16A2A6', light: '#7DD5D7', dark: '#0A6E72', tint: '#D9F2F2' },
};
