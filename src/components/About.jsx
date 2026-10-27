import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function About() {
  const { about } = profile;
  const [lead, ...rest] = about.paragraphs;

  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-paper">
      <div className="page-x py-20 lg:py-28">
        <SectionHeading
          id="about-title"
          index="04"
          label="About"
          title={
            <>
              A little about <em className="italic">me</em>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-2xl font-light leading-snug sm:text-[1.75rem]">{lead}</p>
            {rest.map((p) => (
              <p key={p} className="mt-6 max-w-2xl leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-4">
              {about.photo ? (
                <img src={about.photo} alt={`Portrait of ${profile.name}`} width="64" height="64" className="h-16 w-16 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-ink font-display text-2xl italic text-paper">
                  {profile.initials}
                </span>
              )}
              <div>
                <p className="font-semibold">{profile.name}</p>
                <p className="text-sm text-ink-muted">
                  {profile.role} · {profile.location}
                </p>
              </div>
            </div>

            <h3 className="label mt-10">What I enjoy building</h3>
            <ol className="mt-3 divide-y divide-line border-y border-line">
              {about.enjoys.map((item, i) => (
                <li key={item} className="group flex items-baseline gap-4 py-3">
                  <span className="font-mono text-xs text-burnt">{String(i + 1).padStart(2, '0')}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
