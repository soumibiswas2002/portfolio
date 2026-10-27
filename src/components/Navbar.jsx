import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, KeyRound, Menu, X } from 'lucide-react';
import { profile } from '../data/profile.js';
import { SECTIONS } from '../lib/sections.js';

const NAV = SECTIONS.filter((s) => s.id !== 'home');

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(true);

  // Transparent with light text while over the dark hero, solid cream after.
  useEffect(() => {
    const hero = document.getElementById('home');
    const onScroll = () => setOnHero(window.scrollY < (hero?.offsetHeight ?? 600) - 64);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const dark = onHero && !open;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        dark ? 'border-b border-transparent bg-evergreen-900 text-cream' : 'border-b border-line bg-cream/90 text-ink backdrop-blur-md'
      }`}
    >
      <nav aria-label="Primary" className="page-x flex h-16 items-center justify-between gap-6">
        <a href="#home" className="group flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
          <span className={`grid h-8 w-8 place-items-center rounded-full transition-colors ${dark ? 'bg-brass text-evergreen-950' : 'bg-evergreen-900 text-brass-light'}`}>
            <KeyRound size={15} aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-[20deg]" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition ${
                    dark ? 'text-cream/70 hover:text-cream' : isActive ? 'text-evergreen-900' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brass"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {profile.links.resume && (
            <a href={profile.links.resume} download className={`${dark ? 'btn-brass' : 'btn-primary'} hidden !py-2 sm:inline-flex`}>
              <ArrowDownToLine size={15} aria-hidden="true" />
              Résumé
            </a>
          )}
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center rounded-full border lg:hidden ${dark ? 'border-cream/25' : 'border-ink/15'}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="page-x py-4">
              {NAV.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'location' : undefined}
                    className="flex items-baseline gap-4 border-b border-line py-3 font-display text-2xl font-bold tracking-tight text-evergreen-900"
                  >
                    <span className="font-mono text-xs font-normal text-brass-dark">0{i + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
              {profile.links.resume && (
                <li className="pt-4 sm:hidden">
                  <a href={profile.links.resume} download className="btn-primary w-full">
                    <ArrowDownToLine size={15} aria-hidden="true" />
                    Download Résumé
                  </a>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
