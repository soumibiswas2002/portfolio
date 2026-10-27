// Tenure maths for the experience data ('YYYY-MM' strings, null = present).

const toIndex = (ym) => {
  if (!ym) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

/** Whole months from `from` to `to`, counting both the first and last month. */
export const monthsBetween = (from, to) => Math.max(1, toIndex(to) - toIndex(from) + 1);

/** 22 → "1 yr 10 mo", 4 → "4 mo", 24 → "2 yrs". */
export function formatMonths(total) {
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months) parts.push(`${months} mo`);
  return parts.join(' ');
}

/** Summary across all roles: span, total months, and whether there were gaps between roles. */
export function careerSummary(roles) {
  const sorted = [...roles].sort((a, b) => toIndex(a.from) - toIndex(b.from));
  const first = sorted[0];
  const total = sorted.reduce((sum, r) => sum + monthsBetween(r.from, r.to), 0);
  const continuous = sorted.every((r, i) => i === 0 || toIndex(r.from) - toIndex(sorted[i - 1].to) <= 1);
  return {
    sorted,
    startIndex: toIndex(first.from),
    endIndex: toIndex(null),
    total,
    continuous,
    since: first.start,
    toIndex,
  };
}
