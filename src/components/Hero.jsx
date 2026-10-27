import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowDownToLine } from 'lucide-react';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { experience } from '../data/experience.js';
import { careerSummary } from '../lib/tenure.js';
import SocialLinks from './SocialLinks.jsx';
import KeyRing from './KeyRing.jsx';

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

/** Splits the headline so `headlineAccent` renders in the italic serif accent. */
function Headline() {
  const { headline, headlineAccent } = profile;
  const at = headlineAccent ? headline.indexOf(headlineAccent) : -1;
  if (at === -1) return headline;
  return (
    <>
      {headline.slice(0, at)}
      <em className="font-serif font-normal italic tracking-normal text-brass-light">{headlineAccent}</em>
      {headline.slice(at + headlineAccent.length)}
    </>
  );
}

export default function Hero({ onOpenProject }) {
  const career = careerSummary(experience);
  const facts = [
    [`${profile.experienceYears} yrs`, 'in industry'],
    [String(projects.length), 'systems handed to me'],
    [career.continuous ? 'No gaps' : `Since ${career.since}`, career.continuous ? `continuous since ${career.since}` : 'in software'],
  ];

  return (
    <section id="home" aria-labelledby="hero-title" className="dot-dark relative overflow-hidden bg-evergreen-900 text-cream">
      <div className="page-x grid items-center gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-cream/15 px-3.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-cream/75">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
            {profile.role} · {profile.location}
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            id="hero-title"
            className="mt-7 font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[5.25rem]"
          >
            <Headline />
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-7 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.ul {...rise(0.22)} aria-label="Technology highlights" className="mt-6 flex max-w-xl flex-wrap gap-1.5">
            {profile.highlights.map((item) => (
              <li key={item} className="rounded-full bg-evergreen-800 px-3 py-1 font-mono text-[0.6875rem] text-cream/80">
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-brass group">
              Explore My Work
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            {profile.links.resume && (
              <a href={profile.links.resume} download className="btn-ghost-dark">
                <ArrowDownToLine size={16} aria-hidden="true" />
                Download Résumé
              </a>
            )}
            <SocialLinks tone="dark" className="sm:ml-1" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="lg:col-span-5"
        >
          <KeyRing onOpen={onOpenProject} />
        </motion.div>
      </div>

      <motion.dl {...rise(0.4)} className="border-t border-cream/10">
        <div className="page-x grid grid-cols-3 divide-x divide-cream/10">
          {facts.map(([value, label]) => (
            <div key={label} className="px-3 py-5 first:pl-0 sm:px-6">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-xl font-bold tracking-tight text-brass-light sm:text-3xl">{value}</dd>
              <dd className="mt-1 text-xs text-cream/60 sm:text-sm">{label}</dd>
            </div>
          ))}
        </div>
      </motion.dl>
    </section>
  );
}
