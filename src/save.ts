import { campaign } from './campaign';
export type Bookmark = { v: 1; chapter: string; scene: string; ended: boolean };
export function bookmark(ci: number, si: number, ended = false): Bookmark {
  const ch = campaign[ci]!;
  return { v: 1, chapter: ch.id, scene: ch.scenes[si]!.id, ended };
}
export function recover(raw: string | null): Bookmark | undefined {
  try {
    const b = JSON.parse(raw ?? 'null') as Partial<Bookmark> | null;
    if (b?.v !== 1 || typeof b.ended !== 'boolean') return;
    const ch = campaign.find((c) => c.id === b.chapter);
    if (!ch?.scenes.some((s) => s.id === b.scene)) return;
    return bookmark(
      campaign.indexOf(ch),
      ch.scenes.findIndex((s) => s.id === b.scene),
      b.ended && ch === campaign.at(-1) && ch.id === '14' && b.scene === ch.scenes.at(-1)?.id,
    );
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
