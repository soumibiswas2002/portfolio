import Chrome from './Chrome.jsx';

// Illustration of the IQAC Progress Portal: review pipeline, moderated submissions and department scores.
const ROLES = ['Superadmin', 'Moderator', 'Dept HOD', 'Faculty'];
const PIPELINE = [
  ['Faculty', 'submit'],
  ['HOD', 'final submit'],
  ['Moderator', 'review'],
  ['Superadmin', 'accept / reject'],
];
const ROWS = [
  { dept: 'CSE', campus: 'Campus A', note: 'Evidence complete', status: 'Accepted', score: '+10', tone: 'bg-moss-tint text-moss-dark' },
  { dept: 'ECE', campus: 'Campus B', note: 'Add event report', status: 'Rejected', score: '0', tone: 'bg-clay-tint text-clay-dark' },
  { dept: 'ME', campus: 'Campus A', note: 'Reviewed, forwarded', status: 'Pending', score: '–', tone: 'bg-sky-tint text-sky-dark' },
];
const SCORES = [
  ['CSE', 86],
  ['ECE', 72],
  ['ME', 64],
  ['Civil', 51],
];

export default function IQACPreview() {
  return (
    <div className="h-full bg-teal-tint p-7">
      <Chrome path="iqac / superadmin / reviews">
        <div className="grid h-full grid-cols-[104px_1fr_150px]">
          <aside className="border-r border-ink/10 bg-paper/60 p-3">
            <p className="font-serif text-[14px] italic leading-tight">IQAC Portal</p>
            <p className="mb-2 mt-3 font-mono text-[8px] uppercase tracking-widest text-ink-muted">portals</p>
            {ROLES.map((r, i) => (
              <p key={r} className={`mb-1 rounded-md px-2 py-1.5 text-[10px] ${i === 0 ? 'bg-teal-dark text-white' : 'text-ink-soft'}`}>
                {r}
              </p>
            ))}
            <p className="mt-3 font-mono text-[8px] uppercase tracking-widest text-ink-muted">campuses</p>
            <p className="mt-1 text-[9.5px] text-ink-soft">Campus A · Campus B</p>
          </aside>

          <section className="p-3.5">
            <p className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">review pipeline</p>
            <div className="mt-2 flex items-center gap-1">
              {PIPELINE.map(([who, what], i) => (
                <div key={who} className="flex flex-1 items-center gap-1">
                  <div className={`flex-1 rounded-md border px-1.5 py-1 ${i === 3 ? 'border-teal bg-teal-tint' : 'border-ink/10 bg-white'}`}>
                    <p className="text-[9px] font-semibold leading-tight">{who}</p>
                    <p className="font-mono text-[7px] text-ink-muted">{what}</p>
                  </div>
                  {i < PIPELINE.length - 1 && <span className="text-[9px] text-ink-muted">→</span>}
                </div>
              ))}
            </div>

            <p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-ink-muted">moderated submissions</p>
            <div className="mt-1.5 overflow-hidden rounded-lg border border-ink/10 bg-white">
              {ROWS.map((r) => (
                <div key={r.dept} className="grid grid-cols-[34px_54px_1fr_50px_22px] items-center gap-1 border-b border-ink/5 px-2 py-1.5 text-[9px] last:border-0">
                  <span className="font-semibold">{r.dept}</span>
                  <span className="text-ink-muted">{r.campus}</span>
                  <span className="truncate italic text-ink-soft">“{r.note}”</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-center text-[7.5px] font-semibold ${r.tone}`}>{r.status}</span>
                  <span className="text-right font-mono font-semibold">{r.score}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="border-l border-ink/10 bg-paper/60 p-3">
            <p className="font-mono text-[8.5px] uppercase tracking-widest text-ink-muted">department scores</p>
            <ul className="mt-2 space-y-2">
              {SCORES.map(([d, v], i) => (
                <li key={d}>
                  <div className="flex justify-between text-[9px]">
                    <span className="font-semibold">{d}</span>
                    <span className="font-mono text-ink-muted">{v}</span>
                  </div>
                  <div className="mt-0.5 h-1.5 rounded bg-ink/10">
                    <div className={`h-1.5 rounded ${i === 0 ? 'bg-teal-dark' : 'bg-teal'}`} style={{ width: `${v}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-md border border-dashed border-teal/60 p-1.5 font-mono text-[7.5px] leading-snug text-teal-dark">
              only accepted submissions count toward the score
            </p>
          </section>
        </div>
      </Chrome>
    </div>
  );
}
