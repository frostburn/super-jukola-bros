import type { Ditches } from './ditches';
import type { Crew } from './cooperation';
export type Place = 'forest' | 'farm' | 'road' | 'winter' | 'rock' | 'night' | 'field' | 'feast';
export type Clue = { label: string; found: string };
export type Field = {
  kind: 'field';
  // Nine columns, five rows. @ starts, # blocks, 1..9 are successive encounters.
  rows: string[];
  clues: Clue[];
  rule?: 'track' | 'danger' | 'relay' | 'haul';
  cargo?: string;
  hazard?: string;
};
export type Exchange = {
  prompt: string;
  options: [string, string][];
  accept: number[];
};
export type Conversation = { kind: 'voices'; rounds: Exchange[] };
export type Verse = {
  kind: 'letters';
  tasks: { cue: string; pieces: string[]; answer: string[]; reply: string }[];
};
export type Scene = {
  id: string;
  title: string;
  place: Place;
  opening: string;
  objective: string;
  lead: string;
  action: Field | Conversation | Verse | Crew | Ditches | { kind: 'kurra' } | { kind: 'ledge' };
  close: string;
};
export type Chapter = {
  id: string;
  title: string;
  year: string;
  tales: [string, string][];
  scenes: Scene[];
};
export function reply(prompt: string, options: [string, string][], ...accept: number[]): Exchange {
  return { prompt, options, accept };
}
export function voices(
  id: string,
  title: string,
  place: Place,
  lead: string,
  opening: string,
  objective: string,
  rounds: Exchange[],
  close: string,
): Scene {
  return { id, title, place, lead, opening, objective, action: { kind: 'voices', rounds }, close };
}
export function field(
  id: string,
  title: string,
  place: Place,
  lead: string,
  opening: string,
  objective: string,
  rows: string[],
  clues: [string, string][],
  close: string,
  extra: Partial<Omit<Field, 'kind' | 'rows' | 'clues'>> = {},
): Scene {
  return {
    id,
    title,
    place,
    lead,
    opening,
    objective,
    action: {
      kind: 'field',
      rows,
      clues: clues.map(([label, found]) => ({ label, found })),
      ...extra,
    },
    close,
  };
}
export function letters(
  id: string,
  title: string,
  place: Place,
  lead: string,
  opening: string,
  objective: string,
  tasks: Verse['tasks'],
  close: string,
): Scene {
  return { id, title, place, lead, opening, objective, action: { kind: 'letters', tasks }, close };
}
