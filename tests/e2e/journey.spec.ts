import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Chapter, Field } from '../../src/story';
import { begin, walk, type Walk } from '../../src/field';

// Find a legal ordinary route on the authored board. The browser receives only
// physical keys, including the relay exchanges and the final interaction key.
function route(f: Field) {
  const queue: { s: Walk; keys: string[] }[] = [{ s: begin(f), keys: [] }],
    seen = new Set<string>();
  const period = Math.max(1, f.rows.join('').split('~').length - 1);
  for (let i = 0; i < queue.length; i++) {
    const { s, keys } = queue[i]!;
    if (s.done) return keys;
    const id = [s.at, s.box, s.step, s.turn % period, f.rule === 'relay' ? s.cold : 0].join('/');
    if (seen.has(id)) continue;
    seen.add(id);
    for (const k of ['use', 'left', 'right', 'up', 'down']) {
      const n = walk(f, s, k, false);
      if (!n.lost && (n.step !== s.step || n.at !== s.at || n.cold !== s.cold))
        queue.push({ s: n, keys: [...keys, k] });
    }
  }
  throw new Error('No ordinary route: ' + f.clues.map((c) => c.label).join(', '));
}
test('ordinary controls connect every published chapter and restore a scene checkpoint', async ({
  page,
}) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  const dir = join(process.cwd(), 'src/chapters'),
    files = readdirSync(dir)
      .filter((n) => n.endsWith('.ts'))
      .sort();
  await page.goto('/');
  await page.getByRole('button', { name: 'Aloita kertomus' }).click();
  const keys: Record<string, string> = {
    left: 'ArrowLeft',
    right: 'ArrowRight',
    up: 'ArrowUp',
    down: 'ArrowDown',
    use: 'e',
  };
  for (const file of files) {
    const { chapter } = (await import(join(dir, file))) as { chapter: Chapter };
    await test.step('Chapter ' + chapter.id, async () => {
      for (const [i, s] of chapter.scenes.entries()) {
        await expect(page.getByRole('heading', { name: s.title, exact: true })).toBeVisible();
        if (i === 1 && chapter.id === '01') {
          await page.reload();
          await page.getByRole('button', { name: 'Jatka tallennuksesta' }).click();
          await expect(page.getByRole('heading', { name: s.title, exact: true })).toBeVisible();
        }
        const a = s.action;
        if (a.kind === 'field') {
          for (const k of route(a)) await page.keyboard.press(keys[k]!);
        }
        if (a.kind === 'voices') {
          for (const q of a.rounds) {
            await expect(page.locator('.question')).toHaveText(q.prompt);
            await page
              .getByRole('button', { name: q.options[q.accept[0]!]![0], exact: true })
              .click();
          }
        }
        if (a.kind === 'crew') {
          let resting: number[] = [];
          for (const shift of a.shifts) {
            const available = a.people
              .map((p, i) => ({ i, score: p.skill === shift.skill ? 2 : 1 }))
              .filter((p) => !resting.includes(p.i))
              .sort((x, y) => y.score - x.score);
            const team = available.slice(0, 2);
            for (const p of team) await page.locator('[data-do="crew' + String(p.i) + '"]').click();
            await page.getByRole('button', { name: 'Tee yhdessä' }).click();
            resting = team.map((p) => p.i);
          }
        }
        if (a.kind === 'ledge') {
          for (const side of [0, 0])
            await page.locator('[data-do="hold' + String(side) + '"]').click();
          await expect(page.getByRole('status')).toContainText('samalle reunalle');
          await page.getByRole('button', { name: 'Yritä uudelleen' }).click();
          for (const side of [1, 0, 1, 0, 1])
            await page.locator('[data-do="hold' + String(side) + '"]').click();
        }
        if (a.kind === 'kurra') {
          for (let hit = 0; hit < 2; hit++) {
            await page.waitForFunction(() => {
              const n = document.querySelector('.needle')!.getBoundingClientRect(),
                g = document.querySelector('.gap')!.getBoundingClientRect();
              return n.x > g.x + g.width * 0.25 && n.x < g.x + g.width * 0.75;
            });
            await page.getByRole('button', { name: 'Lyö kurraa' }).press('Enter');
          }
        }
        if (a.kind === 'ditches') {
          for (const cell of [1, 3, 5, 7])
            await page
              .getByRole('button', { name: 'Käännä ojaa ' + String(cell + 1), exact: true })
              .click();
          await page.getByRole('button', { name: 'Laske vesi', exact: true }).click();
        }
        if (a.kind === 'letters') {
          for (const t of a.tasks) {
            for (const p of t.answer)
              await page.getByRole('button', { name: p, exact: true }).first().click();
          }
        }
        await expect(page.getByText(s.close, { exact: true })).toBeVisible();
        if (i === 0 && chapter.id === '08') {
          await page.reload();
          await page.getByRole('button', { name: 'Jatka tallennuksesta' }).click();
          await expect(page.getByText(s.close, { exact: true })).toBeVisible();
        }
        await page.locator('[data-do="next"]').click();
      }
    });
  }
  const end = files.length === 14 ? 'Jälleen yhdessä' : 'Luku on luettu';
  await expect(page.getByRole('heading', { name: end })).toBeVisible();
  if (files.length === 14) {
    await page.reload();
    await page.getByRole('button', { name: 'Palaa päätökseen' }).click();
    await expect(page.getByRole('heading', { name: end })).toBeVisible();
  }
  expect(errors).toEqual([]);
});
