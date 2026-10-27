import { ArrowUpRight, Github, Smartphone } from 'lucide-react';

const LINK_TYPES = [
  { key: 'live', label: 'Live demo', Icon: ArrowUpRight },
  { key: 'repo', label: 'Repository', Icon: Github },
  { key: 'appStore', label: 'App Store', Icon: Smartphone },
  { key: 'playStore', label: 'Google Play', Icon: Smartphone },
];

/** Renders only the links that actually have a URL. Returns null if none do. */
export default function ProjectLinks({ links = {}, title, className = '' }) {
  const available = LINK_TYPES.filter(({ key }) => links[key]);
  if (available.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {available.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={links[key]}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label} for ${title} (opens in a new tab)`}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-semibold transition hover:border-evergreen-700 hover:text-evergreen-700"
          >
            <Icon size={13} aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
