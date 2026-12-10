// Exits in each tile use north/east/south/west bits. Water can only pass
// between reciprocal openings. The spring enters the middle-left tile.
export const outlets = [1, 2, 4, 8] as const;
export type Ditches = { kind: 'ditches'; tiles: number[]; plots: number[]; result: string };
export function turnTile(mask: number) {
  return ((mask << 1) & 15) | (mask >> 3);
}
export function irrigated(tiles: number[]) {
  const wet = new Set<number>(),
    queue = tiles[3]! & 8 ? [3] : [];
  for (let i = 0; i < queue.length; i++) {
    const cell = queue[i]!;
    if (wet.has(cell)) continue;
    wet.add(cell);
    for (const [d, bit] of outlets.entries()) {
      if (!(tiles[cell]! & bit)) continue;
      const x = (cell % 3) + [0, 1, 0, -1][d]!,
        y = Math.floor(cell / 3) + [-1, 0, 1, 0][d]!;
      if (x < 0 || x > 2 || y < 0 || y > 2) continue;
      const n = y * 3 + x;
      if (tiles[n]! & outlets[(d + 2) % 4]!) queue.push(n);
    }
  }
  return wet;
}
export function drained(tiles: number[], plots: number[]) {
  const wet = irrigated(tiles);
  return wet.has(5) && Boolean(tiles[5]! & 2) && plots.every((i) => wet.has(i));
}
