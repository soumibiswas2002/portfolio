// Illustration of AI Guruji: chapter study material, and the AI tutor guiding step by step.
function Phone({ children, className = '' }) {
  return (
    <div className={`h-[340px] w-[172px] rounded-[28px] border-[6px] border-ink bg-white p-3 shadow-lift ${className}`}>
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink/15" />
      {children}
    </div>
  );
}

const TABS = ['Read', 'Exercise', 'Quiz'];

export default function GurujiPreview() {
  return (
    <div className="dot-paper relative flex h-full items-center justify-center gap-10 bg-violet-tint">
      <Phone className="-rotate-3">
        <p className="font-mono text-[8px] uppercase text-ink-muted">CBSE · Class 10 · Science</p>
        <p className="mt-1 text-[12px] font-bold leading-tight">Ch 6 · Life Processes</p>
        <div className="mt-2 flex gap-1">
          {TABS.map((t, i) => (
            <span key={t} className={`rounded-full px-2 py-0.5 text-[8.5px] font-semibold ${i === 0 ? 'bg-violet-dark text-white' : 'bg-ink/5 text-ink-soft'}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-ink/10 p-2">
          <p className="text-[9.5px] font-semibold">6.1 Nutrition</p>
          {[100, 92, 96, 70].map((w, i) => (
            <span key={i} className="mt-1 block h-1 rounded bg-ink/10" style={{ width: `${w}%` }} />
          ))}
          <p className="mt-2 text-[9.5px] font-semibold">6.2 Respiration</p>
          {[94, 100, 60].map((w, i) => (
            <span key={i} className="mt-1 block h-1 rounded bg-ink/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="mt-2.5 rounded-lg border border-dashed border-violet/60 p-2">
          <p className="font-mono text-[8px] uppercase text-violet-dark">AI practice</p>
          <p className="text-[9.5px]">10 questions · this chapter</p>
        </div>
        <p className="mt-2 font-mono text-[7.5px] text-ink-muted">Class 8–12 · CBSE · ICSE</p>
      </Phone>

      <Phone className="translate-y-4 rotate-2">
        <p className="font-mono text-[8px] uppercase text-ink-muted">AI tutor · step by step</p>
        <div className="mt-2 space-y-1.5 text-[9.5px] leading-snug">
          <p className="ml-6 rounded-xl rounded-br-sm bg-ink px-2 py-1.5 text-white">How do I solve 2x + 5 = 15?</p>
          <p className="mr-4 rounded-xl rounded-bl-sm bg-violet-tint px-2 py-1.5">
            <span className="font-semibold text-violet-dark">Hint 1 · </span>What can you do to both sides to remove the +5?
          </p>
          <p className="ml-6 rounded-xl rounded-br-sm bg-ink px-2 py-1.5 text-white">Subtract 5 → 2x = 10</p>
          <p className="mr-4 rounded-xl rounded-bl-sm bg-violet-tint px-2 py-1.5">
            <span className="font-semibold text-violet-dark">Good! Hint 2 · </span>Now, how do you get x on its own?
          </p>
        </div>
        <div className="mt-2.5 flex items-center gap-1">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`h-1.5 flex-1 rounded ${n <= 2 ? 'bg-violet' : 'bg-ink/10'}`} />
          ))}
        </div>
        <p className="mt-1 font-mono text-[7.5px] text-ink-muted">hint 2 of 3 · full solution after more tries</p>
      </Phone>

      <span className="absolute bottom-4 left-5 font-mono text-[9px] uppercase tracking-widest text-ink-muted">iOS · Android · Expo</span>
    </div>
  );
}
