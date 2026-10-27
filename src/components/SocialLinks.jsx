import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';

/** Email / LinkedIn / GitHub entries. Missing ones are skipped. */
export function getSocials() {
  return [
    profile.email && { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, text: profile.email },
    profile.links.linkedin && { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin, text: 'LinkedIn' },
    profile.links.github && { label: 'GitHub', href: profile.links.github, Icon: Github, text: 'GitHub' },
  ].filter(Boolean);
}

export const externalProps = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

const TONES = {
  light: 'border-ink/15 text-ink-soft hover:border-evergreen-700 hover:text-evergreen-700',
  dark: 'border-cream/20 text-cream/75 hover:border-brass hover:text-brass-light',
};

export default function SocialLinks({ tone = 'light', className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {getSocials().map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...externalProps(href)}
            aria-label={label}
            className={`grid h-10 w-10 place-items-center rounded-full border transition ${TONES[tone]}`}
          >
            <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
