import { useReducedMotion } from 'framer-motion';
import Chrome from './Chrome.jsx';

const SECTIONS = [
  { id: 'S1', x: 20, state: 'free' },
  { id: 'S2', x: 110, state: 'occupied' },
  { id: 'S3', x: 200, state: 'alert' },
  { id: 'S4', x: 290, state: 'free' },
];
const FILL = { free: '#E4EBDF', occupied: '#E5E8F6', alert: '#F4E2D6' };
const STROKE = { free: '#7F9A7A', occupied: '#8E99D6', alert: '#C4531F' };

const EVENTS = [
  { t: '12:04:11', text: 'Collision risk · S3', tone: 'text-burnt' },
  { t: '12:04:09', text: 'T-14 entered S2', tone: 'text-ink' },
  { t: '12:04:02', text: 'Sensor 07 online', tone: 'text-sage' },
  { t: '12:03:57', text: 'S1 cleared', tone: 'text-ink' },
  { t: '12:03:48', text: 'T-09 exited S4', tone: 'text-ink' },
];

export default function IoTPreview() {
  const reduce = useReducedMotion();
  return (
    <div className="h-full bg-sage-tint p-7">
      <Chrome path="fleet.monitor / superadmin / live">
        <div className="grid h-full grid-cols-[1fr_170px]">
          <section className="p-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">road sections · zone A</p>
              <p className="flex items-center gap-1.5 font-mono text-[9px] text-sage">
                <span className="h-1.5 w-1.5 rounded-full bg-sage" /> mqtt connected
              </p>
            </div>

            <svg viewBox="0 0 400 150" className="mt-2 w-full" aria-hidden="true">
              <line x1="10" y1="75" x2="390" y2="75" stroke="#1D2433" strokeOpacity="0.12" strokeWidth="44" />
              <line x1="10" y1="75" x2="390" y2="75" stroke="#FBF8F2" strokeWidth="1.5" strokeDasharray="8 8" />
              {SECTIONS.map((s) => (
                <g key={s.id}>
                  <rect x={s.x} y="50" width="86" height="50" rx="6" fill={FILL[s.state]} fillOpacity="0.85" stroke={STROKE[s.state]} strokeWidth="1.2" />
                  <text x={s.x + 6} y="44" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#4A5163">{s.id}</text>
                  <circle cx={s.x + 43} cy="118" r="4" fill={STROKE[s.state]}>
                    {!reduce && s.state === 'alert' && <animate attributeName="r" values="4;7;4" dur="1.4s" repeatCount="indefinite" />}
                  </circle>
                  <line x1={s.x + 43} y1="100" x2={s.x + 43} y2="114" stroke={STROKE[s.state]} strokeWidth="1" strokeDasharray="2 2" />
                </g>
              ))}
              {/* trucks */}
              <rect x="128" y="64" width="34" height="18" rx="3" fill="#1D2433" />
              <rect x="218" y="64" width="30" height="18" rx="3" fill="#1D2433" />
              <rect x="252" y="64" width="30" height="18" rx="3" fill="#C4531F" />
              <text x="232" y="30" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#C4531F">⚠ collision risk</text>
              <line x1="250" y1="34" x2="250" y2="58" stroke="#C4531F" strokeWidth="1" />
            </svg>

            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                ['Trucks active', '12'],
                ['Occupancy', '2 / 4'],
                ['Sensors', '18 online'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-ink/10 px-2.5 py-2">
                  <p className="font-mono text-[8px] uppercase text-ink-muted">{k}</p>
                  <p className="font-display text-[17px]">{v}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="border-l border-ink/10 bg-paper/60 p-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">event feed</p>
            <ul className="mt-2 space-y-2">
              {EVENTS.map((e, i) => (
                <li key={e.t} className={`border-l-2 pl-2 ${i === 0 ? 'border-burnt' : 'border-ink/10'}`}>
                  <p className="font-mono text-[8px] text-ink-muted">{e.t}</p>
                  <p className={`text-[10.5px] font-semibold ${e.tone}`}>{e.text}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Chrome>
    </div>
  );
}
