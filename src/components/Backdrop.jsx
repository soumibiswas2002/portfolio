import { accent } from './accents.js';

/**
 * A soft colour glow (radial gradient, no blur filter). `className` places and
 * sizes it; `strength` is the centre opacity as two hex digits.
 */
export function Glow({ color, strength = '40', drift = false, className = '', delay }) {
  return (
    <span
      aria-hidden="true"
      className={`glow ${drift ? 'animate-drift motion-reduce:animate-none' : ''} ${className}`}
      style={{ '--glow': `${accent(color).hex}${strength}`, animationDelay: delay }}
    />
  );
}

/**
 * Backdrop for dark sections: a hairline grid that fades out from `focus`
 * (a CSS position such as "30% 20%"), with any <Glow>s passed as children.
 */
export default function Backdrop({ focus = '50% 0%', children }) {
  const mask = `radial-gradient(ellipse at ${focus}, black 15%, transparent 70%)`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-lines absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }} />
      {children}
    </div>
  );
}
