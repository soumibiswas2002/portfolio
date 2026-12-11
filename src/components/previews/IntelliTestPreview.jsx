import Chrome from './Chrome.jsx';

// Illustration of AI Copy Correction: upload → OMR details → AI marks → faculty review.
const STEPS = [
  { label: 'Question paper', note: 'DBMS_EndSem.pdf' },
  { label: 'Answer sheets', note: 'sheets.zip · 48' },
  { label: 'OMR details', note: '48 detected' },
  { label: 'AI checked', note: '48 / 48' },
];

const ROWS = [
  { enr: '12021002', reg: '2021-0457', name: 'A. Sen', ai: 41, final: 41 },
  { enr: '12021009', reg: '2021-0463', name: 'R. Das', ai: 36, final: 39, edited: true },
  { enr: '12021014', reg: '2021-0471', name: 'P. Roy', ai: '?', final: '–', review: true },
  { enr: '12021021', reg: '2021-0480', name: 'S. Ghosh', ai: 29, final: 32, edited: true },
];

export default function IntelliTestPreview() {
  return (
    <div className="h-full bg-brass-tint p-7">
      <Chrome path="copy-correction / faculty / dbms-end-sem">
        <div className="grid h-full grid-cols-[118px_1fr_168px]">
          <aside className="border-r border-ink/10 bg-paper/60 p-3">
            <p className="font-serif text-[14px] italic leading-tight">AI Copy Correction</p>
            <p className="mt-1 text-[9px] text-ink-muted">Faculty portal</p>
            <p className="mb-2 mt-3 font-mono text-[8px] uppercase tracking-widest text-ink-muted">steps</p>
            {STEPS.map((s) => (
              <div key={s.label} className="mb-1.5 flex items-start gap-1.5">
                <span className="mt-0.5 grid h-3 w-3 shrink-0 place-items-center rounded-full bg-moss text-[7px] font-bold text-white">✓</span>
                <span>
                  <span className="block text-[10px] font-semibold leading-tight">{s.label}</span>
                  <span className="block font-mono text-[8px] text-ink-muted">{s.note}</span>
                </span>
              </div>
            ))}
            <div className="mt-1 flex items-start gap-1.5">
              <span className="mt-0.5 h-3 w-3 shrink-0 rounded-full border-2 border-brass" />
              <span className="text-[10px] font-semibold leading-tight text-brass-dark">Faculty review</span>
            </div>
          </aside>

          <section className="p-3.5">
            <p className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">students · from OMR</p>
            <div className="mt-2 overflow-hidden rounded-lg border border-ink/10 bg-white">
              <div className="grid grid-cols-[62px_56px_1fr_26px_44px] gap-1 border-b border-ink/10 bg-paper px-2 py-1 font-mono text-[7.5px] uppercase text-ink-muted">
                <span>Enroll no</span>
                <span>Reg no</span>
                <span>Name</span>
                <span>AI</span>
                <span>Final</span>
              </div>
              {ROWS.map((r) => (
                <div
                  key={r.enr}
                  className={`grid grid-cols-[62px_56px_1fr_26px_44px] items-center gap-1 border-b border-ink/5 px-2 py-1.5 text-[9.5px] last:border-0 ${r.edited ? 'bg-brass-tint/60' : r.review ? 'bg-clay-tint/70' : ''}`}
                >
                  <span className="font-mono">{r.enr}</span>
                  <span className="font-mono text-ink-soft">{r.reg}</span>
                  <span className="font-semibold">{r.name}</span>
                  <span className={`font-mono ${r.edited ? 'text-ink-muted line-through' : ''}`}>{r.ai}</span>
                  <span className="font-mono font-semibold">
                    {r.review ? <span className="rounded bg-clay-dark px-1 text-[7.5px] text-white">REVIEW</span> : r.final}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-moss-tint px-2 py-0.5 text-[8.5px] font-semibold text-moss-dark">45 AI marked</span>
              <span className="rounded-full bg-clay-tint px-2 py-0.5 text-[8.5px] font-semibold text-clay-dark">1 needs review</span>
              <span className="rounded-full bg-brass-tint px-2 py-0.5 text-[8.5px] font-semibold text-brass-dark">2 faculty edited</span>
            </div>
          </section>

          <section className="border-l border-ink/10 bg-paper/60 p-3">
            <p className="font-mono text-[8.5px] uppercase tracking-widest text-ink-muted">sheet · R. Das</p>
            <div className="mt-2 rounded-lg border border-ink/10 bg-white p-2">
              <div className="mb-1.5 grid grid-cols-6 gap-0.5" aria-hidden="true">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full ${[2, 7, 9, 13, 16].includes(i) ? 'bg-ink/70' : 'bg-ink/10'}`} />
                ))}
              </div>
              <p className="font-mono text-[7.5px] text-moss-dark">OMR ✓ enroll · reg · name</p>
              {[90, 100, 72, 84].map((w, i) => (
                <span key={i} className="mt-1 block h-1 rounded bg-ink/10" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-ink/10 bg-white p-1.5">
                <p className="font-mono text-[7.5px] uppercase text-ink-muted">AI marks</p>
                <p className="font-serif text-[18px] leading-tight text-ink-muted line-through decoration-clay">36</p>
              </div>
              <div className="rounded-lg border border-brass/50 bg-white p-1.5">
                <p className="font-mono text-[7.5px] uppercase text-brass-dark">Faculty</p>
                <p className="font-serif text-[18px] leading-tight">39</p>
              </div>
            </div>
            <p className="mt-1.5 text-center font-mono text-[8px] font-semibold uppercase text-brass-dark">✎ Faculty edited</p>
            <p className="mt-1.5 rounded-md bg-ink px-2 py-1.5 text-center text-[9.5px] font-semibold text-white">Save marks</p>
          </section>
        </div>
      </Chrome>
    </div>
  );
}
