import { useState } from 'react';
import { profile } from '../data/profile.js';

/*
 * The About section's portrait. Shows profile.about.photo when set (and when
 * it loads); otherwise a designed monogram card, so the layout never breaks.
 * In `npm run dev` the empty state also says where to put the photo.
 */
export default function Portrait({ className = '' }) {
  const { photo } = profile.about;
  const [failed, setFailed] = useState(false);
  const showPhoto = photo && !failed;

  return (
    <figure className={`relative mx-auto w-full max-w-[18.5rem] sm:max-w-sm ${className}`}>
      {/* coloured sheet behind the frame */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-[3deg] rounded-[2rem] bg-gradient-to-br from-brass via-clay to-teal opacity-90" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-paper bg-night-900 shadow-lift">
        {showPhoto ? (
          <img
            src={photo}
            alt={`Portrait of ${profile.name}`}
            width="640"
            height="800"
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-[50%_25%]"
          />
        ) : (
          <div className="relative grid h-full place-items-center overflow-hidden">
            <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-50" />
            <div aria-hidden="true" className="glow -left-16 -top-16 h-64 w-64" style={{ '--glow': '#16A2A666' }} />
            <div aria-hidden="true" className="glow -bottom-20 -right-16 h-72 w-72" style={{ '--glow': '#E0A52655' }} />
            <span aria-hidden="true" className="relative font-serif text-[7rem] italic leading-none text-cream/90">{profile.initials}</span>
            {import.meta.env.DEV && (
              <p className="absolute inset-x-4 top-4 rounded-xl border border-dashed border-cream/30 bg-night-950/70 px-3 py-2 font-mono text-[0.625rem] leading-relaxed text-cream/80">
                Photo slot (only you see this, in dev). Put your photo at <b>public/photo.png</b> and set <b>about.photo: &apos;/photo.png&apos;</b> in src/data/profile.js.
              </p>
            )}
          </div>
        )}

        {/* name tag over the bottom of the frame */}
        <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-paper/95 px-4 py-3 shadow-card">
          <p className="font-display font-semibold leading-tight text-night-900">{profile.name}</p>
          <p className="text-xs text-ink-muted">
            {profile.role} · {profile.location}
          </p>
        </figcaption>
      </div>

      <p aria-hidden="true" className="absolute -right-2 -top-6 rotate-6 font-hand text-3xl text-clay-dark">hi there!</p>
    </figure>
  );
}
