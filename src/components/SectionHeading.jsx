import Reveal from './Reveal.jsx';

/** Editorial section header: "§ 02 — Work" label, big serif title, optional aside. */
export default function SectionHeading({ index, label, title, aside, id }) {
  return (
    <Reveal className="mb-12 grid gap-6 border-t border-ink/15 pt-6 md:mb-16 md:grid-cols-12">
      <p className="label md:col-span-3">
        <span className="text-burnt">§ {index}</span> — {label}
      </p>
      <h2
        id={id}
        className="font-display text-4xl font-light leading-[1.05] tracking-tight text-ink sm:text-5xl md:col-span-6 lg:text-6xl"
      >
        {title}
      </h2>
      {aside && <p className="max-w-xs text-sm leading-relaxed text-ink-soft md:col-span-3 md:justify-self-end">{aside}</p>}
    </Reveal>
  );
}
