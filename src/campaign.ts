import type { Chapter } from './story';
const modules = import.meta.glob<{ chapter: Chapter }>('./chapters/*.ts', { eager: true });
export const campaign = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, m]) => m.chapter);
