import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { principles } from '../data/trust.js';
import SectionHeading, { Accent, SubHeading } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Hobbies from './Hobbies.jsx';
import Portrait from './Portrait.jsx';
import { rotate } from './accents.js';

/** Handwritten sign-off with an underline that draws itself in. */
function Signature() {
  return (
    <div className="flex items-end gap-4">
      <div className="relative">
        <p className="font-hand text-5xl leading-none text-night-900">{profile.firstName}</p>
        <svg viewBox="0 0 160 20" className="absolute -bottom-3 left-0 w-40 overflow-visible" aria-hidden="true">
          <motion.path
            d="M2 12 C 40 2, 80 18, 118 8 S 150 6, 158 10"
            fill="none"
            stroke="#EC6A4C"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
          />
        </svg>
      </div>
      <p className="pb-1 text-sm text-ink-muted">My working principles.</p>
    </div>
  );
}

export default function About() {
  const { about } = profile;
  const [lead, ...rest] = about.paragraphs;

  return (
    // Golden hour in the day cycle: the page warms as the sun gets low.
    <section id="about" aria-labelledby="about-title" className="bg-gradient-to-b from-paper via-[#FCF4E4] to-brass-tint">
      <div className="page-x py-20 lg:py-28">
        <SectionHeading
          section="about"
          kicker="About"
          title={
            <>
              Who you&rsquo;d be <Accent color="clay">working with</Accent>
            </>
          }
        />

        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="pt-6 lg:col-span-4">
            <Portrait />
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-8">
            <p className="font-serif text-[1.75rem] leading-[1.25] text-night-900 sm:text-[2.1rem]">{lead}</p>
            {rest.map((p) => (
              <p key={p} className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}

            <h3 className="label mt-10">What I enjoy building</h3>
            <ol className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {about.enjoys.map((item, i) => (
                <li key={item} className="group flex items-center gap-4 border-b border-line py-3.5">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs font-semibold ${rotate(i).chip}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="mt-20">
          <SubHeading title="How I work" intro="Four things I hold myself to, and where you can see them." />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => {
              const a = rotate(i);
              return (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className={`absolute inset-x-0 top-0 h-1 ${a.bg}`} aria-hidden="true" />
                <span className={`grid h-11 w-11 place-items-center rounded-2xl font-display text-xl font-semibold text-white ${a.solid}`}>{i + 1}</span>
                <p className="mt-5 font-display text-xl font-semibold leading-tight tracking-tight text-night-900">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                <p className="mt-auto border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                  <span className={`font-mono uppercase tracking-wider ${a.text}`}>In practice · </span>
                  {p.practice}
                </p>
              </Reveal>
              );
            })}
          </ol>
          <Reveal className="mt-10">
            <Signature />
          </Reveal>
        </div>

        <Hobbies />
      </div>
    </section>
  );
}
