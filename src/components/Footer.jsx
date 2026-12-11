import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile.js';
import SocialLinks from './SocialLinks.jsx';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-night-950 text-cream">
      <span aria-hidden="true" className="spectrum absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="page-x flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-xs font-bold">{profile.initials}</span>
            {profile.name}
          </p>
          <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-cream/50">
            © {new Date().getFullYear()} · {profile.role}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <SocialLinks tone="dark" />
          <a
            href="#home"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/75 transition hover:border-white/40 hover:text-cream"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
