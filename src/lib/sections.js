import { useEffect, useState } from 'react';

// color: the accent each section is identified by (see components/accents.js).
export const SECTIONS = [
  { id: 'home', label: 'Home', color: 'brass' },
  { id: 'work', label: 'Work', color: 'brass' },
  { id: 'skills', label: 'Skills', color: 'teal' },
  { id: 'experience', label: 'Experience', color: 'teal' },
  { id: 'about', label: 'About', color: 'clay' },
  { id: 'check', label: 'Q&A', color: 'sky' },
  { id: 'contact', label: 'Contact', color: 'brass' },
];

const ids = SECTIONS.map((s) => s.id);

/** Id of the section currently crossing the middle of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}
