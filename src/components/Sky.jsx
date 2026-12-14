import { palette } from '../lib/palette.js';

/*
 * Pieces of the site's day cycle: the page opens at sunrise (intro + hero),
 * runs through the day, sets in the About / Q&A sections and ends at night
 * (Contact). The intro and the hero share these so the hand-over is seamless.
 */

/** Sky at dawn: night overhead, warming to amber at the horizon. */
export const DAWN_SKY = 'linear-gradient(180deg, #061012 0%, #0A1A1E 38%, #17313A 62%, #5A3B2E 86%, #96583A 100%)';

// Same stars on every render (no Math.random), so nothing shifts between paints.
const rand = (i) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const STARS = Array.from({ length: 80 }, (_, i) => ({
  x: rand(i) * 100,
  y: rand(i + 101) * 100,
  size: rand(i + 202) < 0.15 ? 3 : rand(i + 303) < 0.5 ? 2 : 1.5,
  o: 0.35 + rand(i + 404) * 0.55,
  delay: -rand(i + 505) * 5,
}));

/** A twinkling star field filling its (positioned) parent. */
export function Stars({ count = 80, className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {STARS.slice(0, count).map((s, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-cream"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, '--o': s.o, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}

/** The sun disc with its glow. Size and place it with className. */
export function Sun({ className = '', style }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 45%, #FFF6DA 0%, ${palette.brass.light} 42%, ${palette.brass.DEFAULT} 72%, ${palette.clay.DEFAULT} 100%)`,
        boxShadow: '0 0 70px 24px rgba(242,201,96,.45), 0 0 220px 90px rgba(236,106,76,.22)',
        ...style,
      }}
    />
  );
}

/** A crescent moon with a soft halo. */
export function Moon({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <div className="absolute -inset-10 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(243,234,211,.16), transparent)' }} />
      <div className="relative h-full w-full rounded-full" style={{ boxShadow: `inset -14px 10px 0 0 ${palette.cream}` }} />
    </div>
  );
}

/** Two layers of low hills along the bottom edge; the sun sits behind them. */
export function Horizon({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full sm:h-24 ${className}`}>
      <path d="M0 70 C 180 40, 320 52, 480 62 S 820 30, 1000 50 S 1300 66, 1440 44 V120 H0 Z" fill="#0C1F23" />
      <path d="M0 96 C 200 74, 380 90, 560 84 S 900 70, 1100 86 S 1340 94, 1440 80 V120 H0 Z" fill={palette.night[950]} />
    </svg>
  );
}
