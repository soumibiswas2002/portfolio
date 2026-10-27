import { ArrowUp, KeyRound } from 'lucide-react';
import { profile } from '../data/profile.js';
import SocialLinks from './SocialLinks.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-evergreen-950 text-cream">
      <div className="page-x flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-bold">
            <KeyRound size={16} className="text-brass" aria-hidden="true" />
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
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream/75 transition hover:border-brass hover:text-brass-light"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
