import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowDownToLine } from 'lucide-react';
import { profile } from '../data/profile.js';
import SocialLinks from './SocialLinks.jsx';
import SystemMap from './SystemMap.jsx';

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

/** Splits the headline so `headlineAccent` renders in italic burnt orange. */
function Headline() {
  const { headline, headlineAccent } = profile;
  const at = headlineAccent ? headline.indexOf(headlineAccent) : -1;
  if (at === -1) return headline;
  return (
    <>
      {headline.slice(0, at)}
      <em className="font-normal italic text-burnt">{headlineAccent}</em>
      {headline.slice(at + headlineAccent.length)}
    </>
  );
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="page-x relative pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="label flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-ink">{profile.name}</span>
            <span className="h-px w-6 bg-ink/30" aria-hidden="true" />
            <span>{profile.role}</span>
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            id="hero-title"
            className="mt-6 font-display text-[2.6rem] font-light leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.6rem]"
          >
            <Headline />
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.ul {...rise(0.22)} aria-label="Technology highlights" className="mt-6 flex max-w-xl flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink">
            {profile.highlights.map((item, i) => (
              <li key={item} className="flex items-center gap-2">
                {i > 0 && <span className="text-burnt" aria-hidden="true">·</span>}
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group">
              Explore My Work
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            {profile.links.resume && (
              <a href={profile.links.resume} download className="btn-ghost">
                <ArrowDownToLine size={16} aria-hidden="true" />
                Download Résumé
              </a>
            )}
            <SocialLinks className="sm:ml-2" />
          </motion.div>

          <motion.dl {...rise(0.38)} className="mt-12 grid max-w-xl grid-cols-3 border-t border-ink/15 pt-5">
            {[
              ['Experience', `${profile.experienceYears} years`],
              ['Based in', profile.location.split(',')[0]],
              ['Focus', 'Web · Mobile'],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="label">{term}</dt>
                <dd className="mt-1 font-display text-lg sm:text-xl">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <SystemMap />
        </motion.div>
      </div>
    </section>
  );
}
