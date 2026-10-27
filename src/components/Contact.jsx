import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Send } from 'lucide-react';
import { profile } from '../data/profile.js';
import { getSocials } from './SocialLinks.jsx';
import Reveal from './Reveal.jsx';

const field =
  'mt-1.5 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition focus:border-burnt focus:outline-none focus:ring-2 focus:ring-burnt/20';

/** Builds a mailto: link from the form and hands off to the visitor's email app. Nothing is sent from the site. */
function MailForm() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [opened, setOpened] = useState(false);
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Hello from ${form.name || 'your portfolio'}`;
    const body = `${form.message}\n\n— ${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-ivory p-5 shadow-card sm:p-7">
      <p className="label">Write to me</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Your name
          <input name="name" value={form.name} onChange={update} required autoComplete="name" className={field} placeholder="Jane Doe" />
        </label>
        <label className="text-sm font-semibold">
          Subject
          <input name="subject" value={form.subject} onChange={update} className={field} placeholder="A role / a project" />
        </label>
      </div>
      <label className="mt-4 block text-sm font-semibold">
        Message
        <textarea name="message" value={form.message} onChange={update} required rows={4} className={`${field} resize-y`} placeholder="What are you working on?" />
      </label>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xs text-xs text-ink-muted" aria-live="polite">
          {opened ? 'Your email app should have opened with this message. If not, use the address on the left.' : 'Opens your email app with this message filled in.'}
        </p>
        <button type="submit" className="btn-primary">
          <Send size={15} aria-hidden="true" />
          Open in email app
        </button>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="page-x py-20 lg:py-32">
      <Reveal className="border-t border-ink/15 pt-6">
        <p className="label">
          <span className="text-burnt">§ 05</span> — Contact
        </p>
      </Reveal>

      <div className="mt-10 grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 id="contact-title" className="font-display text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.contact.headline.replace(/\?$/, '')}
            <span className="text-burnt">?</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink-soft">{profile.contact.text}</p>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {getSocials().map(({ label, href, Icon, text }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                  className="group flex items-center gap-4 py-4"
                >
                  <Icon size={18} strokeWidth={1.75} className="text-ink-muted" aria-hidden="true" />
                  <span className="label w-20">{label}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">{text}</span>
                  <ArrowUpRight size={16} className="text-ink-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-burnt" aria-hidden="true" />
                </a>
              </li>
            ))}
            {profile.links.resume && (
              <li>
                <a href={profile.links.resume} download className="group flex items-center gap-4 py-4">
                  <ArrowDownToLine size={18} strokeWidth={1.75} className="text-ink-muted" aria-hidden="true" />
                  <span className="label w-20">Résumé</span>
                  <span className="flex-1 font-medium">Download PDF</span>
                  <ArrowUpRight size={16} className="text-ink-muted transition group-hover:text-burnt" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <MailForm />
        </Reveal>
      </div>
    </section>
  );
}
