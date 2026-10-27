import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile.js';
import SocialLinks from './SocialLinks.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="page-x flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl">
            {profile.name}
            <span className="text-burnt">.</span>
          </p>
          <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-widest text-paper/50">
            © {new Date().getFullYear()} · {profile.role}
          </p>
        </div>
        <div className="flex items-center gap-3 [&_a]:border-paper/20 [&_a]:text-paper/70 [&_a:hover]:border-burnt [&_a:hover]:text-burnt">
          <SocialLinks />
          <a href="#home" aria-label="Back to top" className="grid h-10 w-10 place-items-center rounded-full border">
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
