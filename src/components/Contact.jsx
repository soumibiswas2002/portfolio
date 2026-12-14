import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Send } from 'lucide-react';
import { profile } from '../data/profile.js';
import { referenceChecks } from '../data/trust.js';
import { externalProps, getSocials } from './SocialLinks.jsx';
import Reveal from './Reveal.jsx';
import { Kicker } from './SectionHeading.jsx';
import Backdrop, { Glow } from './Backdrop.jsx';
import { Moon, Stars } from './Sky.jsx';
import { accent, rotate } from './accents.js';

const field =
  'mt-1.5 w-full rounded-xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-cream placeholder:text-cream/40 transition focus:border-sky-light focus:outline-none focus:ring-2 focus:ring-sky/30';

/**
 * Builds a mailto: link and hands off to the visitor's email app. Nothing is
 * sent from the site. Questions picked in the reference check can be included.
 */
function MailForm({ checks }) {
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [includeChecks, setIncludeChecks] = useState(true);
  const [opened, setOpened] = useState(false);
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const picked = referenceChecks.filter((c) => checks.includes(c.id));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Hello from ${form.name || 'your portfolio'}`;
    let body = form.message;
    if (includeChecks && picked.length) {
      body += `\n\nI'd like to talk about:\n${picked.map((c) => `- ${c.question}`).join('\n')}`;
    }
    body += `\n\n— ${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-night-800/80 p-5 shadow-lift sm:p-8">
      <span aria-hidden="true" className="spectrum absolute inset-x-0 top-0 h-1" />
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cream/60">Write to me</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-cream">
          Your name
          <input name="name" value={form.name} onChange={update} required autoComplete="name" className={field} placeholder="Jane Doe" />
        </label>
        <label className="text-sm font-semibold text-cream">
          Subject
          <input name="subject" value={form.subject} onChange={update} className={field} placeholder="A role / a project" />
        </label>
      </div>
      <label className="mt-4 block text-sm font-semibold text-cream">
        Message
        <textarea name="message" value={form.message} onChange={update} required rows={4} className={`${field} resize-y`} placeholder="What are you working on?" />
      </label>

      {picked.length > 0 && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-night-950/40 p-3 text-sm text-cream/80">
          <input type="checkbox" checked={includeChecks} onChange={(e) => setIncludeChecks(e.target.checked)} className="mt-0.5 h-4 w-4 accent-teal" />
          <span>
            Include my Q&amp;A picks ({picked.length})
            <span className="mt-0.5 block text-xs text-cream/50">{picked.map((c) => c.short).join(' · ')}</span>
          </span>
        </label>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xs text-xs text-cream/55" aria-live="polite">
          {opened ? 'Your email app should have opened with this message. If not, use the address on the left.' : 'Opens your email app with this message filled in.'}
        </p>
        <button type="submit" className="btn-light">
          <Send size={15} aria-hidden="true" />
          Open in email app
        </button>
      </div>
    </form>
  );
}

export default function Contact({ checks }) {
  return (
    // Night in the day cycle: the last light of the sunset above, then stars and a moon.
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-night-900 text-cream">
      <Backdrop focus="20% 100%">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#5A3B2E]/70 to-transparent" />
        <Stars count={70} className="opacity-80" />
        <Moon className="right-[6%] top-8 h-12 w-12 lg:left-[47%] lg:right-auto lg:top-16 lg:h-16 lg:w-16" />
        <Glow color="teal" className="-bottom-24 -left-32 h-[28rem] w-[28rem]" />
        <Glow color="sky" strength="30" className="-right-32 -top-10 h-[32rem] w-[32rem]" />
      </Backdrop>
      <div className="page-x relative grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
        <Reveal className="lg:col-span-6">
          <Kicker section="contact" label="Contact" tone="dark" />
          <h2 id="contact-title" className="mt-5 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {profile.contact.headline}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">{profile.contact.text}</p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {getSocials().map(({ label, href, Icon, text }, i) => {
              const a = rotate(i);
              return (
              <li key={label}>
                <a href={href} {...externalProps(href)} className="group flex items-center gap-4 py-4">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${a.soft}`}>
                    <Icon size={17} strokeWidth={1.75} className={a.light} aria-hidden="true" />
                  </span>
                  <span className="w-20 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-cream/55">{label}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">{text}</span>
                  <ArrowUpRight size={16} className="text-cream/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream" aria-hidden="true" />
                </a>
              </li>
              );
            })}
            {profile.links.resume && (
              <li>
                <a href={profile.links.resume} download className="group flex items-center gap-4 py-4">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${accent('brass').soft}`}>
                    <ArrowDownToLine size={17} strokeWidth={1.75} className={accent('brass').light} aria-hidden="true" />
                  </span>
                  <span className="w-20 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-cream/55">Résumé</span>
                  <span className="flex-1 font-medium">Download PDF</span>
                  <ArrowUpRight size={16} className="text-cream/50 transition group-hover:text-cream" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <MailForm checks={checks} />
        </Reveal>
      </div>
    </section>
  );
}
