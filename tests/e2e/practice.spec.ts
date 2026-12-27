import { core, date, expect, open, saved, test } from './help.ts';

test('hints open in order, only after a real attempt, and help is remembered', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  const hint = (n: number) => page.getByRole('button', { name: `Hint ${n}` });
  await expect(page.getByText("No AI until you've made an attempt.")).toBeVisible();
  for (const n of [1, 2, 3]) await expect(hint(n)).toBeDisabled();
  const box = page.getByLabel('Your attempt');
  await box.press('ControlOrMeta+End');
  await box.pressSequentially('\n// I do not know what to write here');
  await expect(hint(1)).toBeDisabled();
  await box.pressSequentially('\nint total = 0;\nfor (int i = 0; i < n; i++)');
  await expect(hint(1)).toBeEnabled(); await expect(hint(2)).toBeDisabled();
  await hint(1).click(); await expect(hint(3)).toBeDisabled();
  await hint(2).click(); await expect(page.getByRole('button', { name: 'Solution' })).toBeDisabled();
  await hint(3).click(); await expect(page.getByRole('button', { name: 'Solution' })).toBeEnabled();
  await expect(page.getByRole('heading', { name: 'Why it works' })).toHaveCount(0);
  await page.getByRole('button', { name: 'All tests pass' }).click();
  await expect(page.locator('.result')).toContainText('Solved with hints');
  await expect(page.getByRole('heading', { name: 'Why it works' })).toBeVisible();
  await page.getByLabel('What I got wrong').fill('Started the loop at 0.');
  await page.getByRole('button', { name: 'Save to error log' }).click();
  const s = await saved(page);
  expect(s.cards['problem:first-methods'].due).toBe(date(2));
  expect(s.errors[0]).toMatchObject({ problemId: 'first-methods', mistake: 'Started the loop at 0.' });
  expect(s.problems['first-methods'].solves).toMatchObject([{ outcome: 'hints', date: date(1) }]);
});

test('the 10-minute timer opens the hints', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  await page.getByRole('button', { name: 'Start 10 minutes' }).click();
  const tried = page.getByRole('button', { name: 'I tried for 10 minutes' });
  await expect(tried).toBeDisabled();
  await page.clock.fastForward('09:00');
  await expect(page.getByText(/1:00 left|0:59 left/)).toBeVisible(); await expect(tried).toBeDisabled();
  await page.reload();
  await page.clock.fastForward('01:05');
  await tried.click();
  await expect(page.getByRole('button', { name: 'Hint 1' })).toBeEnabled();
});

test('claiming an attempt elsewhere needs a clear yes', async ({ page }) => {
  await open(page, { hash: '#/practice/first-methods' });
  await page.getByRole('button', { name: 'I already tried elsewhere' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByRole('button', { name: 'Hint 1' })).toBeDisabled();
  await page.getByRole('button', { name: 'I already tried elsewhere' }).click();
  await page.getByRole('button', { name: 'Yes, I tried' }).click();
  await expect(page.getByRole('button', { name: 'Hint 1' })).toBeEnabled();
});

for (const id of ['fill-array-max', 'trace-aliasing']) test(`${id}: wrong answers are marked, never revealed`, async ({ page }) => {
  const p = core.problems.find((x) => x.id === id)!, word = p.type === 'fill' ? 'Blank' : 'Question', answers = p.answers!;
  await open(page, { hash: `#/practice/${id}` });
  const input = (i: number) => page.getByLabel(`${word} ${i + 1}`, { exact: true });
  await input(0).fill(` ${answers[0][0].toUpperCase()} `);
  await input(1).fill('nonsense');
  await page.getByRole('button', { name: 'Check answers' }).click();
  await expect(input(1)).toHaveAttribute('aria-invalid', 'true');
  await expect(input(0)).not.toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByText(`1 of ${answers.length} right.`)).toBeVisible();
  for (const [i, a] of answers.entries()) await input(i).fill(a.at(-1)!);
  await page.getByRole('button', { name: 'Check answers' }).click();
  await expect(page.locator('.result')).toContainText('Solved alone');
  await page.reload();
  await expect(input(1)).toHaveValue(answers[1].at(-1)!);
  await page.getByRole('button', { name: 'Start over' }).click();
  await expect(input(1)).toHaveValue('');
});

test('code box: Tab indents, Escape then Tab leaves, and the draft is saved', async ({ page }) => {
  await open(page, { hash: '#/practice/nc-valid-palindrome' });
  const box = page.getByLabel('Your code');
  await box.fill('def f():'); await box.press('End'); await box.press('Enter'); await box.pressSequentially('x'); await box.press('Enter'); await box.press('Tab'); await box.pressSequentially('y');
  await expect(box).toHaveValue('def f():\n    x\n        y');
  await box.press('Shift+Tab');
  await expect(box).toHaveValue('def f():\n    x\n    y');
  await box.press('Escape'); await box.press('Tab');
  await expect(box).not.toBeFocused();
  await page.reload();
  await expect(box).toHaveValue('def f():\n    x\n    y');
});

test('practice filters narrow the list and stay in the address', async ({ page }) => {
  await open(page, { hash: '#/practice' });
  await page.getByLabel('Course', { exact: true }).selectOption('interview');
  await page.getByLabel('Status').selectOption('new');
  const n = core.problems.filter((p) => p.area === 'interview').length;
  await expect(page.locator('.problem-list li')).toHaveCount(n);
  await page.reload();
  await expect(page.getByLabel('Course', { exact: true })).toHaveValue('interview');
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(page.locator('.problem-list li')).toHaveCount(core.problems.length);
});

test('review: Space flips, numbers grade, "again" comes back, undo works', async ({ page }) => {
  test.skip(!core.cards.some((c) => (core.lessons.find((l) => l.id === c.lesson)?.day ?? 99) <= 3), 'no early cards yet');
  await open(page, { day: 3, hash: '#/review' });
  const lead = page.locator('.lead .num'), total = Number(await lead.textContent());
  expect(total).toBeLessThanOrEqual(12);
  const front = await page.locator('.card-front').textContent();
  await page.keyboard.press('3');
  await expect(lead).toHaveText(String(total));
  await page.keyboard.press('Space');
  await expect(page.locator('.card-back')).toBeVisible();
  expect((await saved(page)).timer).toBeNull();
  await page.keyboard.press('3');
  await expect(lead).toHaveText(String(total - 1));
  await expect(page.locator('.card-front')).not.toHaveText(front!);
  await page.getByRole('button', { name: 'Undo last grade' }).click();
  await expect(page.locator('.card-front')).toHaveText(front!);
  await page.keyboard.press('1');
  await expect(lead).toHaveText(String(total));
  for (let i = 0; i < total; i++) { await page.keyboard.press('Space'); await page.keyboard.press('4'); }
  await expect(page.getByText('Done for today.')).toBeVisible();
});

test('error log: add, edit, delete, undo, search', async ({ page }) => {
  await open(page, { hash: '#/errors' });
  await page.getByLabel('Problem').fill('Digit tools');
  await page.getByLabel('What I got wrong').fill('Lost the remainder.');
  await page.getByLabel('Pattern').fill('Integer division');
  await page.getByRole('button', { name: 'Save to error log' }).click();
  await expect(page.locator('.entries li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Edit Digit tools' }).click();
  await page.getByLabel('The rule to remember').fill('int / int is an int.');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.locator('.entries')).toContainText('int / int is an int.');
  await page.getByRole('button', { name: 'Delete Digit tools' }).click();
  await expect(page.locator('.entries li')).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('.entries li')).toHaveCount(1);
  await page.getByRole('searchbox', { name: 'Search' }).fill('zebra');
  await expect(page.locator('.entries li')).toHaveCount(0);
});
