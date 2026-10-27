import Chrome from './Chrome.jsx';

const ROLES = ['Student', 'Faculty', 'Admin', 'Superadmin'];
const EXAMS = [
  { name: 'Data Structures — Mid-sem', time: '10:00', status: 'Live', tone: 'bg-burnt text-white' },
  { name: 'Operating Systems — Quiz 2', time: '14:30', status: 'Scheduled', tone: 'bg-peri-tint text-ink' },
  { name: 'DBMS — End-sem', time: 'Done', status: 'Evaluating', tone: 'bg-sage-tint text-ink' },
];
const BARS = [42, 58, 51, 66, 73, 61, 79, 70];

export default function IntelliTestPreview() {
  return (
    <div className="h-full bg-burnt-tint p-7">
      <Chrome path="intellitest / faculty / evaluations">
        <div className="grid h-full grid-cols-[112px_1fr_196px]">
          <aside className="border-r border-ink/10 bg-paper/60 p-3">
            <p className="font-display text-[15px] italic">IntelliTest</p>
            <p className="mb-3 mt-3 font-mono text-[8px] uppercase tracking-widest text-ink-muted">portals</p>
            {ROLES.map((r) => (
              <p key={r} className={`mb-1 rounded-md px-2 py-1.5 text-[11px] ${r === 'Faculty' ? 'bg-ink text-white' : 'text-ink-soft'}`}>
                {r}
              </p>
            ))}
            <p className="mt-4 font-mono text-[8px] uppercase tracking-widest text-ink-muted">cron</p>
            <p className="mt-1 font-mono text-[9px] text-ink-soft">*/5 * * * *</p>
          </aside>

          <section className="p-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">exam schedule</p>
            <ul className="mt-2 space-y-1.5">
              {EXAMS.map((e) => (
                <li key={e.name} className="flex items-center justify-between rounded-lg border border-ink/10 px-3 py-2">
                  <span>
                    <span className="block text-[11px] font-semibold">{e.name}</span>
                    <span className="font-mono text-[9px] text-ink-muted">{e.time}</span>
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${e.tone}`}>{e.status}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-ink-muted">class performance</p>
            <div className="mt-2 flex h-[44px] items-end gap-2 border-b border-ink/10">
              {BARS.map((h, i) => (
                <span key={i} className={`flex-1 rounded-t ${i === 6 ? 'bg-burnt' : 'bg-ink/15'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </section>

          <section className="border-l border-ink/10 bg-paper/60 p-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">answer sheet · Q4</p>
            <div className="mt-2 space-y-1.5 rounded-lg border border-ink/10 bg-white p-2.5">
              {[92, 100, 76, 88, 54].map((w, i) => (
                <span key={i} className="block h-1.5 rounded bg-ink/10" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-ink/10 bg-white p-2">
                <p className="font-mono text-[8px] uppercase text-ink-muted">AI score</p>
                <p className="font-display text-[22px] leading-tight text-ink-muted line-through decoration-burnt">7</p>
              </div>
              <div className="rounded-lg border border-burnt/40 bg-white p-2">
                <p className="font-mono text-[8px] uppercase text-burnt">Faculty</p>
                <p className="font-display text-[22px] leading-tight">8</p>
              </div>
            </div>
            <p className="mt-3 rounded-md bg-ink px-2 py-1.5 text-center text-[10px] font-semibold text-white">Override &amp; publish</p>
            <p className="mt-2 font-mono text-[8px] text-ink-muted">bulk upload · sheets.zip</p>
          </section>
        </div>
      </Chrome>
    </div>
  );
}
