function Phone({ children, className = '' }) {
  return (
    <div className={`h-[340px] w-[172px] rounded-[28px] border-[6px] border-ink bg-white p-3 shadow-lift ${className}`}>
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink/15" />
      {children}
    </div>
  );
}

const OPTIONS = ['12 days', '15 days', '18 days', '20 days'];
const SCORES = [
  ['Quant', 78],
  ['Logical', 64],
  ['Verbal', 82],
  ['Data', 55],
];

export default function BenchmarkerPreview() {
  return (
    <div className="dot-paper relative flex h-full items-center justify-center gap-10 bg-burnt-tint">
      <Phone className="-rotate-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[8px] uppercase text-ink-muted">Q 07 / 20</p>
          <p className="rounded-full bg-burnt px-2 py-0.5 font-mono text-[8px] text-white">08:42</p>
        </div>
        <div className="mt-2 h-1 rounded bg-ink/10">
          <div className="h-1 w-[35%] rounded bg-burnt" />
        </div>
        <p className="mt-3 text-[10.5px] font-semibold leading-snug">
          A and B finish a job in 12 days, B alone in 20. How long would A take alone?
        </p>
        <ul className="mt-3 space-y-1.5">
          {OPTIONS.map((o, i) => (
            <li key={o} className={`rounded-lg border px-2 py-1.5 text-[10px] ${i === 3 ?'border-ink bg-ink text-white' : 'border-ink/10'}`}>
              {o}
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg bg-ink/5 py-1.5 text-center text-[10px] font-semibold">Next →</p>
      </Phone>

      <Phone className="translate-y-4 rotate-2">
        <p className="font-mono text-[8px] uppercase text-ink-muted">admin · analytics</p>
        <p className="mt-1 font-display text-[16px] leading-tight">
          Batch <span className="italic text-burnt">B-12</span>
        </p>
        <ul className="mt-3 space-y-2.5">
          {SCORES.map(([k, v]) => (
            <li key={k}>
              <div className="flex justify-between text-[9px]">
                <span>{k}</span>
                <span className="font-mono text-ink-muted">{v}</span>
              </div>
              <div className="mt-1 h-1.5 rounded bg-ink/10">
                <div className="h-1.5 rounded bg-sage" style={{ width: `${v}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-lg border border-dashed border-burnt/50 p-2">
          <p className="font-mono text-[8px] uppercase text-burnt">AI generate</p>
          <p className="text-[9.5px]">20 questions · aptitude · medium</p>
        </div>
      </Phone>

      <span className="absolute bottom-4 left-5 font-mono text-[9px] uppercase tracking-widest text-ink-muted">iOS · Android · Expo</span>
    </div>
  );
}
