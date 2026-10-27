import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { principles } from '../data/trust.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Hobbies from './Hobbies.jsx';

/** Handwritten sign-off with an underline that draws itself in. */
function Signature() {
  return (
    <div className="flex items-end gap-4">
      <div className="relative">
        <p className="font-hand text-5xl leading-none text-evergreen-900">{profile.firstName}</p>
        <svg viewBox="0 0 160 20" className="absolute -bottom-3 left-0 w-40 overflow-visible" aria-hidden="true">
          <motion.path
            d="M2 12 C 40 2, 80 18, 118 8 S 150 6, 158 10"
            fill="none"
            stroke="#C9A24B"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
          />
        </svg>
      </div>
      <p className="pb-1 text-sm text-ink-muted">I stand behind these.</p>
    </div>
  );
}

export default function About() {
  const { about } = profile;
  const [lead, ...rest] = about.paragraphs;

  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper">
      <div className="page-x py-20 lg:py-28">
        <SectionHeading
          id="about-title"
          kicker="05 · About"
          title={
            <>
              Who you&rsquo;d be <Accent>working with</Accent>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-4">
              {about.photo ? (
                <img src={about.photo} alt={`Portrait of ${profile.name}`} width="72" height="72" className="h-[4.5rem] w-[4.5rem] rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-evergreen-900 font-display text-2xl font-bold text-brass-light">
                  {profile.initials}
                </span>
              )}
              <div>
                <p className="font-display text-lg font-bold text-evergreen-900">{profile.name}</p>
                <p className="text-sm text-ink-muted">
                  {profile.role} · {profile.location}
                </p>
              </div>
            </div>
            <p className="mt-8 font-serif text-2xl leading-snug text-ink sm:text-[1.75rem]">{lead}</p>
            {rest.map((p) => (
              <p key={p} className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <h3 className="label">What I enjoy building</h3>
            <ol className="mt-3 divide-y divide-line border-y border-line">
              {about.enjoys.map((item, i) => (
                <li key={item} className="group flex items-baseline gap-4 py-3.5">
                  <span className="font-mono text-xs text-brass-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-3xl font-bold tracking-tight text-evergreen-900">How I work</h3>
            <p className="mt-2 text-ink-soft">Four things I hold myself to, and where you can see them.</p>
          </Reveal>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="flex flex-col rounded-[1.5rem] border border-line bg-cream p-6">
                <span className="font-display text-5xl font-extrabold leading-none text-brass">{i + 1}</span>
                <p className="mt-4 font-display text-xl font-bold leading-tight tracking-tight text-evergreen-900">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                <p className="mt-auto border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                  <span className="font-mono uppercase tracking-wider text-moss-dark">In practice · </span>
                  {p.practice}
                </p>
              </Reveal>
            ))}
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
