export const helpers = ['Juhani', 'Aapo', 'Simeoni', 'Timo', 'Eero'] as const;
// Three steps lead inward from each edge. Every helper can brace either
// brother once. Pulling too far ahead on one side breaks the shared hold.
export function catchBrother(steps: readonly number[], side: number) {
  const next = [...steps];
  next[side] = (next[side] ?? 0) + 1;
  const slipped = Math.abs(next[0]! - next[1]!) > 1;
  return { next, slipped };
}
