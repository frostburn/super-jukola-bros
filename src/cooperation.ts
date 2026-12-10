export type Shift = { task: string; need: number; skill: string; result: string };
export type Crew = { kind: 'crew'; people: { name: string; skill: string }[]; shifts: Shift[] };
export function strength(work: Crew, turn: number, team: number[], resting: number[]) {
  const skill = work.shifts[turn]!.skill;
  return team.reduce(
    (sum, i) => sum + (resting.includes(i) ? 0 : work.people[i]!.skill === skill ? 2 : 1),
    0,
  );
}
