import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Send } from 'lucide-react';
import { profile } from '../data/profile.js';
import { referenceChecks } from '../data/trust.js';
import { externalProps, getSocials } from './SocialLinks.jsx';
import Reveal from './Reveal.jsx';

const field =
  'mt-1.5 w-full rounded-xl border border-cream/15 bg-evergreen-800 px-4 py-3 text-sm text-cream placeholder:text-cream/40 transition focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25';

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
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-cream/10 bg-evergreen-950/40 p-5 sm:p-7">
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-brass">Write to me</p>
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
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-cream/10 bg-evergreen-800/60 p-3 text-sm text-cream/80">
          <input type="checkbox" checked={includeChecks} onChange={(e) => setIncludeChecks(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#C9A24B]" />
          <span>
            Include my reference-check questions ({picked.length})
            <span className="mt-0.5 block text-xs text-cream/50">{picked.map((c) => c.short).join(' · ')}</span>
          </span>
        </label>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xs text-xs text-cream/55" aria-live="polite">
          {opened ? 'Your email app should have opened with this message. If not, use the address on the left.' : 'Opens your email app with this message filled in.'}
        </p>
        <button type="submit" className="btn-brass">
          <Send size={15} aria-hidden="true" />
          Open in email app
        </button>
      </div>
    </form>
  );
}

export default function Contact({ checks }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="dot-dark bg-evergreen-900 text-cream">
      <div className="page-x grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
        <Reveal className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brass">06 · Contact</p>
          <h2 id="contact-title" className="mt-4 font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            {profile.contact.headline}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">{profile.contact.text}</p>

          <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
            {getSocials().map(({ label, href, Icon, text }) => (
              <li key={label}>
                <a href={href} {...externalProps(href)} className="group flex items-center gap-4 py-4">
                  <Icon size={18} strokeWidth={1.75} className="text-brass" aria-hidden="true" />
                  <span className="w-20 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-cream/55">{label}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">{text}</span>
                  <ArrowUpRight size={16} className="text-cream/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass" aria-hidden="true" />
                </a>
              </li>
            ))}
            {profile.links.resume && (
              <li>
                <a href={profile.links.resume} download className="group flex items-center gap-4 py-4">
                  <ArrowDownToLine size={18} strokeWidth={1.75} className="text-brass" aria-hidden="true" />
                  <span className="w-20 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-cream/55">Résumé</span>
                  <span className="flex-1 font-medium">Download PDF</span>
                  <ArrowUpRight size={16} className="text-cream/50 transition group-hover:text-brass" aria-hidden="true" />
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
