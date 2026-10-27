import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';

/** Icon links to email / LinkedIn / GitHub. Missing entries are skipped. */
export function getSocials() {
  return [
    profile.email && { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, text: profile.email },
    profile.links.linkedin && { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin, text: 'LinkedIn' },
    profile.links.github && { label: 'GitHub', href: profile.links.github, Icon: Github, text: 'GitHub' },
  ].filter(Boolean);
}

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {getSocials().map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink-soft transition hover:border-burnt hover:text-burnt"
          >
            <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
