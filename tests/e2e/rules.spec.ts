/** Regressions: each test here once failed. */
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { blocksDone, core, date, expect, noSideScroll, open, plan, saved, solve, test } from './help.ts';

const upTo = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const title = (id: string) => (core.problems.find((p) => p.id === id) ?? core.lessons.find((l) => l.id === id))!.title;
const answerAll = async (page: Page, id: string) => {
  const p = core.problems.find((x) => x.id === id)!;
  for (const [i, a] of p.answers!.entries()) await page.getByLabel(`${p.type === 'fill' ? 'Blank' : 'Question'} ${i + 1}`, { exact: true }).fill(a[0]);
  await page.getByRole('button', { name: 'Check answers' }).click();
};
const GREEN = 'I wrote this in IntelliJ and every test is green';

test('a reader who only does minimum days moves on from Day 1 and is never told they are starting', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: /Minimum day/ }).click();
  for (const box of await page.locator('.block .check').all()) await box.check();
  const day1 = await saved(page);
  const minimum = Object.fromEntries(plan.days.slice(0, 23).flatMap((d) => d.minimum.map((_, i) => [`${d.day}:${i}`, date(d.day)])));
  expect(Object.keys(day1.minimum).every((k) => k in minimum)).toBe(true);
  await page.evaluate((s) => localStorage.setItem('spring-ready', s), JSON.stringify({ ...day1, minimum, minimumOn: Object.fromEntries(upTo(24).map((n) => [n, true])) }));
  for (const n of [2, 13, 24]) {
    await page.goto(`#/?date=${date(n)}`); await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(plan.days[n - 1].theme);
    await expect(page.locator('.blocks')).not.toContainText(plan.days[0].blocks[0].title);
    await expect(page.getByText("You're starting on Day")).toHaveCount(0);
    await expect(page.locator('.facts')).toContainText(`${Math.min(n, 23)} days`);
  }
});

test('"All tests pass" on an untouched starter asks first, and records nothing on Cancel', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  const pass = page.getByRole('button', { name: 'All tests pass' });
  await pass.click();
  await expect(page.getByRole('dialog', { name: 'Is every test green?' })).toBeVisible();
  // The long button fits on a phone.
  await page.setViewportSize({ width: 375, height: 812 });
  const [d, b] = [await page.getByRole('dialog').boundingBox(), await page.getByRole('button', { name: GREEN }).boundingBox()];
  expect(b!.x).toBeGreaterThan(d!.x + 12); expect(b!.x + b!.width).toBeLessThan(d!.x + d!.width - 12);
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.locator('.result')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Solution' })).toBeDisabled();
  await pass.click();
  await page.getByRole('button', { name: GREEN }).click();
  await expect(page.locator('.result')).toContainText('Solved alone');
});

test('one added letter or question marks do not open the hints', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  const box = page.getByLabel('Your attempt'), hint = page.getByRole('button', { name: 'Hint 1' });
  await box.fill((await box.inputValue()).replace('TODO', 'TODOx'));
  await expect(hint).toBeDisabled();
  await box.fill((await box.inputValue()).replace(/throw new.*/, 'return a > b ? a : b;'));
  await expect(hint).toBeEnabled();
  await page.goto('#/practice/trace-aliasing');
  const n = core.problems.find((p) => p.id === 'trace-aliasing')!.answers!.length;
  const fill = async (v: (i: number) => string) => { for (let i = 0; i < n; i++) await page.getByLabel(`Question ${i + 1}`, { exact: true }).fill(v(i)); await page.getByRole('button', { name: 'Check answers' }).click(); };
  await fill(() => '?');
  await expect(hint).toBeDisabled();
  await fill((i) => String(90 + i));
  await expect(hint).toBeEnabled();
});

for (const [n, points] of [[7, 1], [16, 0], [23, 0]] as const) test(`minimum day ${n}: only the assigned checkpoint problems, their own clock and score`, async ({ page }) => {
  const day = plan.days[n - 1], cp = day.checkpoint!, item = day.minimum[0], next = plan.days[n];
  await open(page, { day: n, state: { blocks: blocksDone(upTo(n - 1)) } });
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await expect(page.locator('.block.now')).toContainText(`${item.problems.length} problem`);
  await expect(page.locator('.block.now h2')).toHaveText(/^Checkpoint \d, short version$/);
  await page.getByRole('link', { name: 'Go to the checkpoint' }).click();
  await expect(page.locator('.lead')).toContainText('Short version');
  await page.getByRole('button', { name: `Start the ${item.minutes} minutes` }).click();
  await expect(page.locator('.problem-list li')).toHaveCount(item.problems.length);
  // The rest stay sealed.
  await page.goto(`#/practice/${cp.problems.find((id) => !item.problems.includes(id))}`);
  await expect(page.getByText('not part of the short checkpoint')).toBeVisible();
  if (points) {
    const trace = item.problems.find((id) => core.problems.find((p) => p.id === id)!.type === 'trace')!;
    await page.goto(`#/practice/${trace}`);
    await answerAll(page, trace);
  }
  await page.goto(`#/checkpoint/${cp.id}`);
  await page.clock.fastForward(item.minutes * 60_000 + 60_000);
  await expect(page.locator('.note')).toContainText(`${points} of ${item.problems.length} point`);
  await page.getByRole('button', { name: 'Mark the checkpoint done' }).click();
  expect((await saved(page)).minimum[`${n}:0`]).toBe(date(n));
  // Half or more was missed, so the next day is the second pass.
  await page.goto(`#/?date=${date(n + 1)}`); await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(next.reteach!.theme);
  await expect(page.locator('.note').filter({ hasText: 'short version' })).toBeVisible();
});

test('a short checkpoint with less than half missed keeps the normal plan', async ({ page }) => {
  const day = plan.days[15], cp = day.checkpoint!, item = day.minimum[0];
  await open(page, { day: 17, state: { blocks: blocksDone(upTo(15)), minimumOn: { 16: true }, minimum: { '16:0': date(16), '16:1': date(16), '16:2': date(16) },
    problems: { [item.problems[0]]: solve(date(16)) }, checkpoints: { [cp.id]: { date: date(16), startedAt: 1, finishedAt: 2, short: { problems: item.problems, minutes: 25 } } } } });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(plan.days[16].theme);
});

for (const n of [16, 23]) test(`failing checkpoint on day ${n} in the browser changes day ${n + 1} and names what was taken out`, async ({ page }) => {
  const cp = plan.days[n - 1].checkpoint!, next = plan.days[n], trace = cp.problems.find((id) => core.problems.find((p) => p.id === id)!.type === 'trace')!, write = cp.problems.find((id) => core.problems.find((p) => p.id === id)!.runner === 'java')!;
  await open(page, { day: n, state: { blocks: blocksDone(upTo(n - 1)) } });
  await page.getByRole('link', { name: 'Go to the checkpoint' }).click();
  await page.getByRole('button', { name: `Start the ${cp.minutes} minutes` }).click();
  await page.getByRole('link', { name: title(trace) }).click();
  await answerAll(page, trace);
  await expect(page.locator('.result')).toContainText('Solved alone');
  await page.goto(`#/practice/${write}`);
  await page.getByRole('button', { name: 'All tests pass' }).click();
  await expect(page.getByRole('dialog')).toContainText('counts toward your checkpoint score');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.goto(`#/checkpoint/${cp.id}`);
  await page.getByRole('button', { name: 'Finish the checkpoint' }).click();
  await page.getByRole('button', { name: 'Finish', exact: true }).click();
  await expect(page.locator('.note')).toContainText(`1 of ${cp.problems.length} points`);
  await page.goto(`#/?date=${date(n + 1)}`); await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(next.reteach!.theme);
  const note = page.locator('.note').filter({ hasText: 'Swapped out for reteaching' });
  const gone = next.blocks.filter((b) => next.reteach!.blocks.some((r) => r.id === b.id)).flatMap((b) => b.problems).filter((id) => ![...next.blocks.filter((b) => !next.reteach!.blocks.some((r) => r.id === b.id)), ...next.reteach!.blocks].some((b) => b.problems.includes(id)));
  for (const id of gone) await expect(note).toContainText(title(id));
  await page.goto('#/plan');
  await expect(page.locator('#changes')).toContainText('Swapped out for reteaching');
  await expect(page.locator('#changes')).not.toContainText('Nothing has moved');
  await page.setViewportSize({ width: 375, height: 812 }); await noSideScroll(page);
});

test('after four missed days, Plan shows topics in order and titles that match', async ({ page }) => {
  await open(page, { day: 9, state: { blocks: blocksDone([1, 2, 3, 4]) } });
  await expect(page.locator('.block h2').first()).toHaveText(plan.days[4].blocks[0].title);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(plan.days[4].theme);
  await page.goto('#/plan');
  await expect(page.getByRole('region', { name: 'Moved blocks' })).toBeVisible();
  const rows = await page.getByRole('region', { name: 'Moved blocks' }).locator('tbody tr').evaluateAll((trs) => trs.map((tr) => [...tr.querySelectorAll('td')].slice(1, 3).map((td) => Number(td.textContent!.replace(/\D/g, '')))));
  expect(rows.length).toBeGreaterThan(5);
  expect(rows).toEqual([...rows].sort((a, b) => a[0] - b[0] || a[1] - b[1]));
  expect(rows.every(([, to], i) => i === 0 || to >= rows[i - 1][1])).toBe(true);
});

test('Escape in a dialog returns focus to what opened it', async ({ page }) => {
  await open(page, { hash: '#/settings', state: { problems: { 'first-methods': { tried: true, hints: 3 } } } });
  for (const [hash, name, dialog] of [['#/settings', 'Reset everything', 'Delete all progress?'], ['#/settings', /^Shortcuts/, 'Shortcuts'], ['#/practice/first-methods', 'Solution', 'Open the solution?']] as const) {
    await page.goto(hash);
    const opener = page.getByRole('button', { name, exact: typeof name === 'string' });
    await opener.focus(); await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: dialog })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(opener).toBeFocused();
  }
  // Going ahead replaces the button, so focus stays in the same section instead of falling to the page.
  await page.getByRole('button', { name: 'Solution' }).click();
  await page.getByRole('button', { name: 'Open the solution' }).click();
  await expect(page.getByRole('heading', { name: 'Solution', exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.activeElement !== document.body)).toBe(true);
});

test('review ahead: after the due cards, by course, without changing their dates', async ({ page }) => {
  const mine = core.cards.filter((c) => c.area === 'data8').slice(0, 3), other = core.cards.find((c) => c.area === 'cs61b')!;
  const log = (due: string) => ({ box: 3, due, added: date(1), last: date(4), reps: 2, lapses: 0 });
  const cards = { ...Object.fromEntries(core.cards.map((c) => [c.id, { ...log(date(20)), last: null }])), ...Object.fromEntries(mine.map((c, i) => [c.id, log(date(8 + i))])), [other.id]: log(date(7)) };
  await open(page, { day: 7, state: { blocks: blocksDone(upTo(6)), cards } });
  await page.locator('.block').last().getByRole('button', { expanded: false }).click();
  await page.getByRole('link', { name: 'Data C8 cards, once more' }).click();
  await expect(page.locator('.lead')).toContainText('1 to go');
  await page.keyboard.press('Space'); await page.keyboard.press('3');
  await expect(page.locator('.lead')).toContainText('3 Data C8 cards to go over early');
  await page.keyboard.press('Space'); await page.keyboard.press('4');
  await page.keyboard.press('Space'); await page.keyboard.press('1');
  await page.keyboard.press('Space'); await page.keyboard.press('3');
  // The forgotten one comes round again.
  await expect(page.locator('.lead')).toContainText('1 Data C8 cards');
  await page.keyboard.press('Space'); await page.keyboard.press('3');
  await expect(page.getByText("That was every Data C8 card you've started.")).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Review ahead' })).toBeVisible();
  const s = await saved(page);
  expect(mine.map((c) => s.cards[c.id].due)).toEqual([date(8), date(8), date(10)]);
  expect(s.cards[mine[0].id]).toEqual(cards[mine[0].id]);
  expect(s.reviews[date(7)].n).toBe(1);
});

test('two tabs on the same trace problem keep both answers', async ({ page, context }) => {
  await open(page, { hash: '#/practice/trace-aliasing' });
  const two = await context.newPage();
  await two.clock.install({ time: new Date(`${date(1)}T09:00:00-08:00`) });
  await two.goto('#/practice/trace-aliasing');
  const q = (p: Page, i: number) => p.getByLabel(`Question ${i}`, { exact: true });
  await q(two, 1).waitFor();
  await q(page, 1).fill('from one');
  await q(two, 2).fill('from two');
  await expect(q(page, 2)).toHaveValue('from two');
  await expect(q(two, 1)).toHaveValue('from one');
  await q(page, 1).fill('edited');
  await expect(q(two, 1)).toHaveValue('edited');
  expect((await saved(page)).problems['trace-aliasing'].answers.slice(0, 2)).toEqual(['edited', 'from two']);
});

test('an import that does not fit says so and changes nothing', async ({ page }) => {
  await open(page, { day: 3, hash: '#/settings', state: { blocks: blocksDone([1, 2]), scratch: 'mine' } });
  const before = await saved(page), file = (n: number) => ({ name: 'big.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'spring-ready', state: { v: 2, scratch: 'x'.repeat(n) } })) });
  await page.getByLabel('Import file').setInputFiles(file(12_000_000));
  await expect(page.getByRole('alert')).toContainText('Nothing was changed');
  // Small enough to try, but the rest of the storage is taken.
  await page.evaluate(() => localStorage.setItem('filler', 'x'.repeat(4_000_000)));
  await page.getByLabel('Import file').setInputFiles(file(3_000_000));
  await page.getByRole('button', { name: 'Replace' }).click();
  await expect(page.getByRole('alert')).toContainText(/nothing was changed/i);
  await expect(page.getByText('Imported.')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Backup' })).toBeVisible();
  expect(await saved(page)).toMatchObject(before);
});

test('switching to a minimum day during a checkpoint makes it the short one, and back again', async ({ page }) => {
  const day = plan.days[6], cp = day.checkpoint!, item = day.minimum[0], other = cp.problems.find((id) => !item.problems.includes(id))!;
  await open(page, { day: 7, hash: `#/checkpoint/${cp.id}`, state: { blocks: blocksDone(upTo(6)) } });
  await page.getByRole('button', { name: `Start the ${cp.minutes} minutes` }).click();
  await expect(page.locator('.problem-list li')).toHaveCount(cp.problems.length);
  const trace = item.problems.find((id) => core.problems.find((p) => p.id === id)!.type === 'trace')!, write = item.problems.find((id) => id !== trace)!;
  await page.goto(`#/practice/${trace}`);
  await page.getByLabel('Question 1', { exact: true }).fill('kept');
  await page.clock.fastForward(30 * 60_000);
  await page.goto('#/');
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await expect(page.locator('.toast')).toContainText('short version');
  await page.goto(`#/checkpoint/${cp.id}`);
  await expect(page.locator('.problem-list li')).toHaveCount(item.problems.length);
  await expect(page.locator('.bigclock')).toHaveText(/^2[45]:\d\d/);
  await page.goto(`#/practice/${other}`);
  await expect(page.getByText('not part of the short checkpoint')).toBeVisible();
  // Changing one's mind gives the full one back.
  await page.goto('#/');
  await page.getByRole('button', { name: /Full day/ }).click();
  expect((await saved(page)).checkpoints[cp.id].short).toBeNull();
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await page.goto(`#/practice/${trace}`);
  await expect(page.getByLabel('Question 1', { exact: true })).toHaveValue('kept');
  await answerAll(page, trace);
  await page.goto(`#/practice/${write}`);
  await page.getByRole('button', { name: 'All tests pass' }).click();
  await page.getByRole('button', { name: GREEN }).click();
  await page.goto(`#/checkpoint/${cp.id}`);
  await page.getByRole('button', { name: 'Finish the checkpoint' }).click();
  await expect(page.locator('.note')).toContainText('2 of 2 points, short version. Enough to move on.');
  expect((await saved(page)).minimum['7:0']).toBe(date(7));
  await page.goto(`#/?date=${date(8)}`); await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(plan.days[7].theme);
});

test('starting on January 5: checkpoints wait for their material, and the site says so', async ({ page }) => {
  await open(page, { on: '2027-01-05', hash: '#/plan' });
  const flagged = await page.locator('.calendar .cell').evaluateAll((cells) => cells.map((c, i) => c.querySelector('.is-checkpoint') ? i + 1 : 0).filter((n) => n >= 11));
  expect(flagged).not.toContain(16);
  const line = page.locator('#changes p').filter({ hasText: 'Checkpoint 1 moved from Day 7' });
  await expect(line).toContainText('It comes after the topics it tests.');
  const to = Number(/to Day (\d+)/.exec((await line.textContent())!)![1]);
  expect(flagged).toContain(to);
  await expect(page.locator('#changes p').filter({ hasText: /^Checkpoint 2 (moved from Day 16|no longer fits)/ })).toBeVisible();
  await page.goto(`#/day/${to}`);
  await expect(page.locator('.note')).toContainText('Checkpoint 1 moved here from Day 7.');
  await expect(page.locator('.block h2').filter({ hasText: 'Checkpoint 1' })).toBeVisible();
  await page.goto('#/day/16');
  await expect(page.locator('.note')).toContainText('Checkpoint 2');
  await expect(page.getByRole('heading', { level: 1 })).not.toContainText('Checkpoint 2');
});

test('the short checkpoint works on the day it slid to', async ({ page }) => {
  const day = plan.days[6], cp = day.checkpoint!, item = day.minimum[0], late = plan.days[5].blocks.filter((b) => b.area === 'cs61b').map((b) => b.id);
  await open(page, { day: 8, state: { blocks: { ...blocksDone(upTo(5)), ...Object.fromEntries(late.map((id) => [id, { done: date(7), seconds: 0 }])) } } });
  await expect(page.locator('.note').first()).toContainText('Checkpoint 1 moved here from Day 7. It comes after the topics it tests.');
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await page.getByRole('link', { name: 'Go to the checkpoint' }).click();
  await page.getByRole('button', { name: `Start the ${item.minutes} minutes` }).click();
  await page.clock.fastForward(item.minutes * 60_000 + 60_000);
  await expect(page.locator('.note')).toContainText(`0 of ${item.problems.length} points`);
  await page.getByRole('button', { name: 'Mark the checkpoint done' }).click();
  await page.goto(`#/?date=${date(9)}`); await page.reload();
  await expect(page.locator('.note').filter({ hasText: cp.title })).toContainText('Swapped out for reteaching');
  await expect(page.locator('.block h2').filter({ hasText: plan.days[7].reteach!.blocks[0].title })).toBeVisible();
});

test('minimum days count their minutes on Progress', async ({ page }) => {
  const minimum = Object.fromEntries(plan.days.slice(0, 4).flatMap((d) => d.minimum.map((_, i) => [`${d.day}:${i}`, date(d.day)])));
  const hours = plan.days.slice(0, 4).flatMap((d) => d.minimum).reduce((t, m) => t + m.minutes, 0) / 60;
  await open(page, { day: 5, hash: '#/progress', state: { minimum, minimumOn: { 1: true, 2: true, 3: true, 4: true } } });
  await expect(page.locator('.section').filter({ hasText: 'Hours by course' }).locator('p').first()).toContainText(`${hours.toFixed(1).replace(/\.0$/, '')} of`);
  await expect(page.locator('.verdict')).toContainText('Behind');
  await expect(page.locator('.verdict')).toContainText('what your minimum days left out');
});

test('opening hints and the solution by keyboard keeps focus on what opened', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  const press = async (name: string) => { await page.getByRole('button', { name }).focus(); await page.keyboard.press('Enter'); };
  await press('I already tried elsewhere'); await press('Yes, I tried');
  await expect(page.getByRole('button', { name: 'Hint 1' })).toBeFocused();
  for (const n of [1, 2, 3]) { await press(`Hint ${n}`); await expect(page.getByRole('heading', { name: `Hint ${n}` })).toBeFocused(); }
  await press('Solution'); await press('Open the solution');
  await expect(page.getByRole('heading', { name: 'Solution', exact: true })).toBeFocused();
});

test('pasting the starter twice does not open the hints', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  const box = page.getByLabel('Your attempt'), starter = await box.inputValue();
  await box.fill(starter + starter);
  await expect.poll(async () => (await saved(page)).problems['first-methods']?.attempt).toBe(starter + starter);
  await expect(page.getByRole('button', { name: 'Hint 1' })).toBeDisabled();
});

for (const width of [375, 1440]) test(`axe with the timer running, a short checkpoint and Review ahead, ${width} px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 812 });
  const cards = Object.fromEntries(core.cards.map((c) => [c.id, { box: 3, due: date(20), added: date(1), last: date(4), reps: 2, lapses: 0 }]));
  await open(page, { day: 7, state: { blocks: blocksDone(upTo(6)), cards } });
  const scan = async () => (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await page.goto(`#/checkpoint/${plan.days[6].checkpoint!.id}`);
  await expect(page.getByRole('button', { name: /^Start the/ })).toBeVisible();
  expect(await scan(), 'before the short checkpoint').toEqual([]);
  await page.getByRole('button', { name: /^Start the/ }).click();
  await expect(page.locator('.running:visible')).toBeVisible();
  expect(await scan(), 'running').toEqual([]);
  await page.goto('#/'); await expect(page.locator('.block.now')).toBeVisible();
  expect(await scan(), 'today').toEqual([]);
  await page.goto('#/review'); await expect(page.getByRole('heading', { name: 'Review ahead' })).toBeVisible();
  expect(await scan(), 'review ahead').toEqual([]);
});

test('a missed checkpoint is flagged on its new day only', async ({ page }) => {
  await open(page, { day: 8, hash: '#/plan', state: { blocks: blocksDone(upTo(6)) } });
  await expect(page.locator('.calendar .cell').nth(7).locator('.is-checkpoint')).toBeVisible();
  await expect(page.locator('.calendar .cell').nth(6).locator('.is-checkpoint')).toHaveCount(0);
  await page.goto('#/');
  await expect(page.locator('.note').first()).toContainText('Checkpoint 1 moved here from Day 7. Not done on Day 7.');
  await expect(page.locator('.note').first()).not.toContainText('Go over the checkpoint');
});
