import { campaign } from './campaign';
export type Bookmark = {
  v: 2;
  chapter: string;
  scene: string;
  ended: boolean;
  outcome: string | null;
};
export function bookmark(
  ci: number,
  si: number,
  ended = false,
  outcome: string | null = null,
): Bookmark {
  const ch = campaign[ci]!;
  return { v: 2, chapter: ch.id, scene: ch.scenes[si]!.id, ended, outcome };
}
export function recover(raw: string | null): Bookmark | undefined {
  try {
    const b = JSON.parse(raw ?? 'null') as Record<string, unknown> | null;
    if (!b || (b.v !== 1 && b.v !== 2) || typeof b.ended !== 'boolean') return;
    const ch = campaign.find((c) => c.id === b.chapter);
    if (!ch) return;
    const si = ch.scenes.findIndex((s) => s.id === b.scene);
    if (si < 0) return;
    const ended = b.ended && ch.id === '14' && si === ch.scenes.length - 1;
    const outcome = b.v === 2 && typeof b.outcome === 'string' ? b.outcome.slice(0, 2000) : null;
    return bookmark(campaign.indexOf(ch), si, ended, outcome);
  } catch {
    return;
  }
}
export function read(key: string) {
  try {
    return localStorage.getItem('jukola.' + key);
  } catch {
    return null;
  }
}
export function write(key: string, value: string) {
  try {
    localStorage.setItem('jukola.' + key, value);
    return true;
  } catch {
    return false;
  }
}
