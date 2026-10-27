import Chrome from './Chrome.jsx';

const MODULES = ['Dashboard', 'HR', 'Accounts', 'Examinations', 'Admissions', 'Settings'];
const ROWS = [
  ['EMP-0142', 'Leave request', 'HR', 'Pending'],
  ['ACC-2210', 'Fee reconciliation', 'Accounts', 'Approved'],
  ['COE-0087', 'Result moderation', 'COE', 'In review'],
  ['EMP-0139', 'Onboarding', 'HR', 'Approved'],
];
const STATUS = { Pending: 'bg-burnt-tint text-burnt', Approved: 'bg-sage-tint text-ink', 'In review': 'bg-peri-tint text-ink' };

export default function ERPPreview() {
  return (
    <div className="h-full bg-peri-tint p-7">
      <Chrome path="erp / hr / requests">
        <div className="grid h-full grid-cols-[122px_1fr]">
          <aside className="bg-ink p-3 text-white">
            <p className="font-display text-[15px]">
              Campus<span className="italic text-peri">ERP</span>
            </p>
            <ul className="mt-4 space-y-1">
              {MODULES.map((m) => (
                <li key={m} className={`rounded-md px-2 py-1.5 text-[11px] ${m === 'HR' ? 'bg-white/15' : 'text-white/60'}`}>
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-md border border-white/15 px-2 py-1.5 font-mono text-[8px] text-white/60">role: hr_manager</p>
          </aside>

          <section className="p-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                ['Open requests', '24', 'bg-burnt'],
                ['Approved today', '9', 'bg-sage'],
                ['Departments', '6', 'bg-peri'],
              ].map(([k, v, c]) => (
                <div key={k} className="rounded-lg border border-ink/10 p-2.5">
                  <span className={`block h-1 w-6 rounded ${c}`} />
                  <p className="mt-2 font-mono text-[8px] uppercase text-ink-muted">{k}</p>
                  <p className="font-display text-[20px] leading-tight">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 overflow-hidden rounded-lg border border-ink/10">
              <div className="grid grid-cols-[80px_1fr_72px_72px] bg-paper px-3 py-1.5 font-mono text-[8px] uppercase tracking-wider text-ink-muted">
                <span>ID</span>
                <span>Request</span>
                <span>Module</span>
                <span>Status</span>
              </div>
              {ROWS.map(([id, req, mod, st]) => (
                <div key={id} className="grid grid-cols-[80px_1fr_72px_72px] items-center border-t border-ink/10 px-3 py-2 text-[10.5px]">
                  <span className="font-mono text-[9px] text-ink-muted">{id}</span>
                  <span className="font-semibold">{req}</span>
                  <span className="text-ink-soft">{mod}</span>
                  <span className={`w-fit rounded-full px-2 py-0.5 text-[9px] font-semibold ${STATUS[st]}`}>{st}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Chrome>
    </div>
  );
}
