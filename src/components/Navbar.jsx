import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { profile } from '../data/profile.js';
import { SECTIONS } from '../lib/sections.js';
import { accent } from './accents.js';

const NAV = SECTIONS.filter((s) => s.id !== 'home');

/** Floating pill navigation: dark glass over the hero, light glass after. */
export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(true);
  // Section to scroll to once the mobile menu has closed: scrolling while it
  // animates shut makes the browser cancel the smooth scroll.
  const pendingTarget = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const hero = document.getElementById('home');
    const onScroll = () => setOnHero(window.scrollY < (hero?.offsetHeight ?? 600) - 80);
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

  const dark = onHero;
  // Colour of inactive links for the current navbar tone.
  const linkIdle = dark ? 'text-cream/65 hover:text-cream' : 'text-ink-soft hover:text-ink';

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Reading progress, in the site's spectrum */}
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="spectrum h-[3px] origin-left" />

      <div className="page-x pt-3">
        <div
          className={`rounded-[1.6rem] border shadow-card transition-colors duration-300 ${
            dark ? 'border-white/10 bg-night-900/90 text-cream' : 'border-ink/10 bg-paper/85 text-ink backdrop-blur-xl'
          }`}
        >
          <nav aria-label="Primary" className="flex h-14 items-center justify-between gap-4 pl-2 pr-2 sm:pl-3">
            <a href="#home" className="group flex items-center gap-2.5 rounded-full pr-2" aria-label={`${profile.name}, back to top`}>
              <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-night-950 font-display text-sm font-bold text-cream">
                <span aria-hidden="true" className="spectrum absolute inset-x-0 bottom-0 h-[3px]" />
                {profile.initials}
              </span>
              <span className="font-display text-[1.05rem] font-semibold tracking-tight">{profile.name}</span>
            </a>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {NAV.map((item) => {
                const isActive = active === item.id;
                const a = accent(item.color);
                return (
                  <li key={item.id} className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full ${dark ? 'bg-white/10' : a.tint}`}
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition ${
                        isActive ? (dark ? 'text-cream' : a.text) : linkIdle
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${a.bg} ${isActive ? '' : 'opacity-0'}`} aria-hidden="true" />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              {profile.links.resume && (
                <a href={profile.links.resume} download className={`${dark ? 'btn-light' : 'btn-primary'} hidden !px-4 !py-2 sm:inline-flex`}>
                  <ArrowDownToLine size={15} aria-hidden="true" />
                  Résumé
                </a>
              )}
              <button
                type="button"
                className={`grid h-10 w-10 place-items-center rounded-full border lg:hidden ${dark ? 'border-white/15' : 'border-ink/15'}`}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>
            </div>
          </nav>

          <AnimatePresence
            onExitComplete={() => {
              const id = pendingTarget.current;
              pendingTarget.current = null;
              if (!id) return;
              history.pushState(null, '', `#${id}`);
              document.getElementById(id)?.scrollIntoView();
            }}
          >
            {open && (
              <motion.div
                id="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden lg:hidden"
              >
                <ul className={`mx-3 border-t pb-3 pt-1 ${dark ? 'border-white/10' : 'border-ink/10'}`}>
                  {NAV.map((item, i) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          // Let the browser handle new-tab / new-window clicks.
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                          e.preventDefault();
                          pendingTarget.current = item.id;
                          setOpen(false);
                        }}
                        aria-current={active === item.id ? 'location' : undefined}
                        className="flex items-center gap-4 rounded-xl px-2 py-3 font-display text-xl font-semibold tracking-tight"
                      >
                        <span className={`h-2.5 w-2.5 rounded-[3px] ${accent(item.color).bg}`} aria-hidden="true" />
                        {item.label}
                        <span className={`ml-auto font-mono text-xs font-normal ${dark ? 'text-cream/50' : 'text-ink-muted'}`}>0{i + 1}</span>
                      </a>
                    </li>
                  ))}
                  {profile.links.resume && (
                    <li className="pt-2 sm:hidden">
                      <a href={profile.links.resume} download className={`${dark ? 'btn-light' : 'btn-primary'} w-full`}>
                        <ArrowDownToLine size={15} aria-hidden="true" />
                        Download Résumé
                      </a>
                    </li>
                  )}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
