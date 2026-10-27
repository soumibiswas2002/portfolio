/** Minimal light app-window frame shared by the web previews. */
export default function Chrome({ path, children, className = '' }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-lift ${className}`}>
      <div className="flex items-center gap-3 border-b border-ink/10 bg-paper px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        </span>
        <span className="rounded-md bg-ivory px-2 py-0.5 font-mono text-[10px] text-ink-muted">{path}</span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}
