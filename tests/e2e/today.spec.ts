import { blocksDone, core, date, expect, open, plan, saved, solve, test } from './help.ts';

const first = plan.days[0], block = (page: import('@playwright/test').Page, title: string) => page.getByRole('article', { name: title, exact: true });

test('Day 1 opens on a complete three-hour plan with one obvious first block', async ({ page }) => {
  await open(page);
  await expect(page.locator('.above').first()).toHaveText(`Saturday, December 26 · Day 1 of 24`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(first.theme);
  await expect(page.locator('.facts')).toContainText('24 days');
  await expect(page.getByText('3 h planned')).toBeVisible();
  await expect(page.locator('.block')).toHaveCount(first.blocks.length);
  await expect(page.locator('.block.now')).toHaveCount(1);
  await expect(page.locator('.block.now h2')).toHaveText(first.blocks[0].title);
  await expect(page.locator('.block.open')).toHaveCount(1);
  await expect(page.locator('.note')).toHaveCount(0);
});

test('finishing blocks moves the focus on, survives a reload and keeps the streak', async ({ page }) => {
  await open(page);
  for (const [i, b] of first.blocks.entries()) {
    await page.getByRole('checkbox', { name: `Done: ${b.title}` }).check();
    if (first.blocks[i + 1]) await expect(page.locator('.block.now h2')).toHaveText(first.blocks[i + 1].title);
  }
  await expect(page.getByText('Day 1 is done.')).toBeVisible();
  await expect(page.locator('.facts')).toContainText('1 day');
  await page.reload();
  await expect(page.getByText('Day 1 is done.')).toBeVisible();
  expect(Object.keys((await saved(page)).blocks)).toHaveLength(first.blocks.length);
});

test('the timer survives a reload and a sleeping tab, and tells you once when time is up', async ({ page }) => {
  await open(page);
  const now = page.locator('.block.now');
  await now.getByRole('button', { name: 'Start' }).click();
  await page.clock.fastForward('10:00');
  await expect(now.getByRole('timer')).toHaveText(/^(50:00|49:5\d)$/);
  await page.reload();
  await expect(page.locator('.block.now').getByRole('timer')).toHaveText(/^(50:00|49:5\d)$/);
  await expect(page).toHaveTitle(/^\(49:\d\d\)|^\(50:00\)/);
  await page.clock.fastForward('50:00');
  await expect(page.getByText("Time's up for this block (1 h).")).toBeVisible();
  await page.clock.fastForward('08:00:00');
  await page.locator('.block.now').getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByText('The timer was left running.')).toBeVisible();
  expect((await saved(page)).blocks[first.blocks[0].id].seconds).toBe(3600);
  await expect(page.locator('.block.now').getByRole('timer')).toHaveText('+0:00');
});

test('a minimum day takes 45 minutes and keeps the streak', async ({ page }) => {
  await open(page, { day: 2, state: { blocks: blocksDone([1]) } });
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await expect(page.getByText('45 min planned')).toBeVisible();
  await expect(page.locator('.block.now').getByRole('timer')).toHaveText(`${plan.days[1].minimum[0].minutes}:00`);
  const boxes = page.locator('.block .check');
  await expect(boxes).toHaveCount(plan.days[1].minimum.length);
  for (let i = 0; i < plan.days[1].minimum.length; i++) await boxes.nth(i).check();
  await expect(page.getByText('Minimum day done. Your streak holds.')).toBeVisible();
  await expect(page.locator('.facts')).toContainText('2 days');
});

test('a first visit on Day 2 starts with setup, explains itself, and can restart the plan', async ({ page }) => {
  await open(page, { day: 2 });
  await expect(page.getByRole('heading', { name: "You're starting on Day 2. That's fine." })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(first.theme);
  await expect(page.locator('.block h2').first()).toHaveText(first.blocks[0].title);
  await expect(page.locator('.block.now')).toContainText('Moved from Day 1');
  const minutes = (await page.locator('.block .mins').allTextContents()).reduce((n, t) => n + parseInt(t), 0);
  expect(minutes).toBeLessThanOrEqual(180); expect(minutes).toBeGreaterThanOrEqual(120);
  await page.getByRole('button', { name: 'Start from today' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(first.theme);
  await expect(page.locator('.block')).toHaveCount(first.blocks.length);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByRole('heading', { name: "You're starting on Day 2. That's fine." })).toBeVisible();
});

test('a minimum day before setup is done asks for setup first', async ({ page }) => {
  await open(page, { day: 3 });
  await page.getByRole('button', { name: /Minimum day/ }).click();
  await expect(page.locator('.block.now h2')).toHaveText(first.blocks[0].title);
  await page.keyboard.press('Escape');
  await page.locator('h1').click();
  await page.keyboard.press('Space');
  expect((await saved(page)).timer.block).toBe(first.blocks[0].id);
  for (const box of await page.locator('.block .check').all()) await box.check();
  await expect(page.locator('.facts')).toContainText('1 day');
});

test('missed essential work moves, and the plan says what moved and what was dropped', async ({ page }) => {
  const missed = plan.days[5].blocks.find((b) => b.priority === 1)!;
  await open(page, { day: 7, state: { blocks: blocksDone([1, 2, 3, 4, 5, 6], [missed.id]) }, hash: '#/plan' });
  const moved = page.getByRole('region', { name: 'Moved blocks' });
  await expect(moved).toContainText(missed.title);
  await expect(moved).toContainText('Not done on Day 6.');
  await expect(page.locator('.cell').nth(5)).toContainText('Partly done');
  await expect(page.locator('.cell').nth(4)).toContainText('Done');
  await expect(page.locator('.cell').nth(6)).toContainText('Today');
  await expect(page.locator('.cell').nth(6)).toContainText('Checkpoint');
  await page.goto('#/progress');
  await expect(page.locator('.verdict')).toContainText('Slightly behind');
  await expect(page.locator('.verdict')).toContainText('Cut these first');
});

test('a weak checkpoint changes the next day, with a reason and a way out', async ({ page }) => {
  const day = plan.days[6], cp = day.checkpoint!, next = plan.days[7];
  const problems = { [cp.problems[0]]: solve(date(7)), [cp.problems[1]]: solve(date(7), 'hints') };
  await open(page, { day: 8, state: { blocks: blocksDone([1, 2, 3, 4, 5, 6, 7]), problems, checkpoints: { [cp.id]: { date: date(7), startedAt: 1, finishedAt: 2 } } } });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(next.reteach!.theme);
  await expect(page.locator('.note')).toContainText(`1.5 of ${cp.problems.length} points, ${cp.passPoints} needed`);
  await expect(page.locator('.block h2').first()).toHaveText(next.reteach!.blocks[0].title);
  await page.getByRole('button', { name: 'Use the normal plan instead' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(next.theme);
  await page.getByRole('button', { name: 'Use the second-pass plan' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(next.reteach!.theme);
});

test('taking a checkpoint: timed, hints locked until the end, then scored', async ({ page }) => {
  const cp = plan.days[6].checkpoint!, trace = core.problems.find((p) => p.id === cp.problems.find((id) => core.problems.find((x) => x.id === id)?.type === 'trace'))!;
  test.skip(!trace, 'checkpoint content is not written yet');
  await open(page, { day: 7, state: { blocks: blocksDone([1, 2, 3, 4, 5, 6]) } });
  await page.getByRole('link', { name: 'Go to the checkpoint' }).click();
  await page.goto(`#/practice/${trace.id}`);
  await expect(page.getByText('This problem is part of a checkpoint.')).toBeVisible();
  await page.getByRole('link', { name: 'Go to the checkpoint' }).click();
  await page.getByRole('button', { name: /Start the 75 minutes/ }).click();
  await page.getByRole('link', { name: trace.title }).click();
  await expect(page.getByText('These open when the checkpoint ends.')).toBeVisible();
  for (const [i, a] of trace.answers!.entries()) await page.getByLabel(`Question ${i + 1}`, { exact: true }).fill(a[0]);
  await page.getByRole('button', { name: 'Check answers' }).click();
  await expect(page.locator('.result')).toContainText('Solved alone');
  await page.getByRole('link', { name: 'Back to the checkpoint' }).first().click();
  await page.clock.fastForward('01:16:00');
  await expect(page.locator('.note')).toContainText(`1 of ${cp.problems.length} points`);
});

test('the combined weekly block leads to cards, the weekly form and the check-in', async ({ page }) => {
  const day = plan.days.find((d) => d.blocks.some((b) => b.action === 'weekly'))!, weekly = day.blocks.find((b) => b.action === 'weekly')!;
  await open(page, { day: day.day, state: { blocks: blocksDone(Array.from({ length: day.day - 1 }, (_, i) => i + 1)) } });
  await block(page, weekly.title).getByRole('button', { name: new RegExp(weekly.title) }).click();
  const box = block(page, weekly.title);
  await expect(box.getByRole('link', { name: 'Review cards' })).toHaveAttribute('href', '#/review');
  await box.getByRole('button', { name: 'Check-in' }).click();
  await expect(page.locator('#check-in')).toBeFocused();
  await box.getByRole('link', { name: 'Weekly review' }).click();
  await page.getByLabel('What went well?').fill('Drew every pointer.');
  await page.getByRole('button', { name: 'Save review' }).click();
  await page.reload();
  await expect(page.getByLabel('What went well?')).toHaveValue('Drew every pointer.');
});

test('the check-in saves, and the backup reminder appears after a week', async ({ page }) => {
  await open(page, { day: 9, state: { blocks: blocksDone([1, 2, 3, 4, 5, 6, 7, 8]) } });
  await expect(page.getByText("You haven't made a backup yet.")).toBeVisible();
  await page.getByLabel('Solved alone').fill('3');
  await page.getByLabel(/Applications sent/).fill('2');
  await page.getByRole('radio', { name: '4' }).check();
  await page.getByRole('button', { name: 'Save check-in' }).click();
  expect((await saved(page)).checkins[date(9)]).toEqual({ alone: 3, help: 0, confidence: 4, applications: 2 });
});

test('before Day 1 and after Day 24 the page still makes sense', async ({ page }) => {
  await open(page, { on: '2026-12-23' });
  await expect(page.locator('.above').first()).toContainText('Starts in 3 days');
  await page.goto('#/?date=2027-01-20');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The semester is on');
  await expect(page.getByRole('heading', { name: /First-week/ })).toBeVisible();
  await expect(page.getByText('Showing the site as of 2027-01-20.')).toBeVisible();
});

test('the day changes at local midnight, but not under a running timer', async ({ page }) => {
  await open(page, { day: 1, at: '23:59:30' });
  await page.clock.fastForward('01:00');
  await expect(page.locator('.above').first()).toContainText('Day 2 of 24');
});
test('work that runs past midnight stays on the evening it started', async ({ page }) => {
  await open(page, { day: 1, at: '23:50:00' });
  await page.locator('.block.now').getByRole('button', { name: 'Start' }).click();
  await page.clock.fastForward('20:00');
  await expect(page.locator('.above').first()).toContainText('Day 1 of 24');
  await page.locator('.block.now').getByRole('button', { name: 'Mark done' }).click();
  expect((await saved(page)).blocks[first.blocks[0].id].done).toBe(date(1));
});
