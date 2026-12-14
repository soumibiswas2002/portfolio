import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowDownToLine, Briefcase } from 'lucide-react';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { experience } from '../data/experience.js';
import { careerSummary } from '../lib/tenure.js';
import SocialLinks from './SocialLinks.jsx';
import ProjectShowcase from './ProjectShowcase.jsx';
import Backdrop, { Glow } from './Backdrop.jsx';
import LiveDot from './LiveDot.jsx';
import { useIntroReady } from './Intro.jsx';
import { DAWN_SKY, Horizon, Stars, Sun } from './Sky.jsx';
import { accent, rotate } from './accents.js';

const EASE = [0.22, 1, 0.36, 1];
const HIDDEN = { opacity: 0, y: 20 };
// Entrances hold at HIDDEN until the first-load intro has lifted away.
const rise = (delay, ready) => ({
  initial: HIDDEN,
  animate: ready ? { opacity: 1, y: 0 } : HIDDEN,
  transition: { duration: 0.8, ease: EASE, delay },
});

/** Splits the headline so `headlineAccent` renders in the italic serif spectrum. */
function Headline() {
  const { headline, headlineAccent } = profile;
  const at = headlineAccent ? headline.indexOf(headlineAccent) : -1;
  if (at === -1) return headline;
  return (
    <>
      {headline.slice(0, at)}
      <em className="text-spectrum pr-1 font-serif font-normal italic tracking-[-0.01em]">{headlineAccent}</em>
      {headline.slice(at + headlineAccent.length)}
    </>
  );
}

function Stat({ value, label, color, delay, className = '' }) {
  const a = accent(color);
  const ready = useIntroReady();
  return (
    <motion.div {...rise(delay, ready)} className={`relative overflow-hidden rounded-2xl border border-white/10 bg-night-950/45 p-5 ${className}`}>
      <Glow color={color} strength="50" className="-right-12 -top-12 h-36 w-36" />
      <dt className="text-sm text-cream/60">{label}</dt>
      <dd className={`mt-2 font-display text-3xl font-semibold tracking-tight sm:text-[2.1rem] ${a.light}`}>{value}</dd>
    </motion.div>
  );
}

export default function Hero({ onOpenProject }) {
  const career = careerSummary(experience);
  const current = experience.find((r) => !r.to);
  const ready = useIntroReady();
  // Dawn: the sun keeps climbing as you scroll the hero away.
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const sunY = useTransform(scrollYProgress, [0, 1], [0, -160]);

  return (
    <section ref={ref} id="home" aria-labelledby="hero-title" className="relative overflow-hidden text-cream" style={{ background: DAWN_SKY }}>
      <Backdrop focus="30% 20%">
        {/* the last stars of the night, fading toward the horizon */}
        <Stars count={50} className="bottom-1/2 opacity-60 [mask-image:linear-gradient(black,transparent)]" />
        <Glow color="teal" strength="40" drift className="-left-48 -top-48 h-[38rem] w-[38rem]" />
        <div className="absolute inset-x-0 bottom-0 h-[60%]" style={{ background: 'radial-gradient(ellipse 55% 60% at 50% 100%, rgba(242,201,96,.45), rgba(236,106,76,.2) 45%, transparent 75%)' }} />
        <motion.div style={{ y: sunY, x: '-50%' }} className="absolute bottom-[-5.5rem] left-1/2 h-48 w-48 sm:h-60 sm:w-60">
          <Sun className="inset-0" />
        </motion.div>
        <Horizon />
      </Backdrop>

      <div className="page-x relative pb-36 pt-28 sm:pt-32 lg:pb-44">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              {...rise(0, ready)}
              className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cream/75"
            >
              <LiveDot />
              <span>
                {profile.role} · {profile.location}
              </span>
            </motion.p>

            <motion.h1
              {...rise(0.08, ready)}
              id="hero-title"
              className="mt-7 font-display text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[5.4rem]"
            >
              <Headline />
            </motion.h1>

            <motion.p {...rise(0.16, ready)} className="mt-7 max-w-xl text-base leading-relaxed text-cream/70 sm:text-lg">
              {profile.intro}
            </motion.p>

            <motion.ul {...rise(0.22, ready)} aria-label="Technology highlights" className="mt-6 flex max-w-xl flex-wrap gap-2">
              {profile.highlights.map((item, i) => (
                <li key={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.8125rem] text-cream/85">
                  <span className={`h-1.5 w-1.5 rounded-full ${rotate(i).bg}`} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.div {...rise(0.3, ready)} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-light group">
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
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 1, ease: EASE, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[2rem] border border-white/10 bg-night-800/60 p-4 shadow-lift sm:p-5">
              <div className="flex items-center justify-between px-1 pb-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-cream/50">
                <span>Selected work</span>
                <span>{String(projects.length).padStart(2, '0')} projects</span>
              </div>
              <ProjectShowcase onOpen={onOpenProject} />
            </div>
          </motion.div>
        </div>

        {/* Bento facts */}
        <dl className="mt-14 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-4">
          <Stat value={`${profile.experienceYears} yrs`} label="in industry" color="brass" delay={0.36} />
          <Stat value={String(projects.length)} label="major projects delivered" color="sky" delay={0.42} />
          <Stat
            value={career.continuous ? 'No gaps' : `Since ${career.since}`}
            label={career.continuous ? `continuous since ${career.since}` : 'in software'}
            color="moss"
            delay={0.48}
            className="col-span-2 lg:col-span-1"
          />
          {current && (
            <motion.div {...rise(0.54, ready)} className="col-span-2 flex items-center gap-4 rounded-2xl border border-white/10 bg-night-950/45 p-5 lg:col-span-1">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/20 text-teal-light">
                <Briefcase size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-sm text-cream/60">Currently</dt>
                <dd className="mt-0.5 font-semibold leading-snug text-cream">{current.role}</dd>
                <dd className="text-sm text-cream/60">{current.shortCompany}</dd>
              </div>
            </motion.div>
          )}
        </dl>
      </div>
    </section>
  );
}
