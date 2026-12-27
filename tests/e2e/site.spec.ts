import { readFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { blocksDone, core, date, expect, noSideScroll, open, plan, saved, solve, test } from './help.ts';

const busy = {
  blocks: blocksDone([1, 2, 3, 4], [plan.days[2].blocks[0].id]), neetcodeStart: 5,
  problems: { 'first-methods': solve(date(1), 'hints'), 'trace-aliasing': { ...solve(date(5), 'read'), hints: 3, solution: true } },
  errors: [{ id: 'a', date: date(2), problem: 'Digit tools', problemId: null, mistake: 'm', rule: 'r', pattern: 'division' }, { id: 'b', date: date(3), problem: 'Arrays', problemId: null, mistake: 'm', rule: 'r', pattern: 'off by one' }],
  checkins: { [date(1)]: { alone: 1, help: 1, confidence: 3, applications: 1 } }, ethics: { course: 'X', items: [{ id: '1', text: 'Chapter 1', done: false }] },
};
const ROUTES = ['#/', '#/day/2', '#/day/9', '#/plan', '#/weekly/9', '#/course/cs61b', '#/course/data8', '#/course/interview', '#/course/ethics', '#/course/logistics', `#/lesson/${core.lessons[0].id}`,
  ...(core.references[0] ? [`#/reference/${core.references[0].id}`] : []), '#/practice', '#/practice/first-methods', '#/practice/nc-valid-palindrome', '#/practice/trace-aliasing', '#/practice/fill-array-max',
  `#/checkpoint/${plan.days[6].checkpoint!.id}`, '#/review', '#/errors', '#/progress', '#/settings'];

for (const colorScheme of ['light', 'dark'] as const) for (const route of ROUTES) test(`axe and layout, ${colorScheme}: ${route}`, async ({ page }) => {
  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, { day: 5, state: busy, hash: route });
  await expect(page.locator('.skeleton')).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
  await expect(page.locator('h1')).toHaveCount(1);
  // Open everything that folds, so its contents are checked too.
  await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); });
  const scan = async () => (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze())
    .violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  expect(await scan()).toEqual([]);
  await noSideScroll(page);
  await page.setViewportSize({ width: 768, height: 1024 }); await noSideScroll(page);
  await page.setViewportSize({ width: 375, height: 812 }); await noSideScroll(page);
  expect(await scan()).toEqual([]);
});

test('shortcuts work, and never while typing', async ({ page }) => {
  await open(page);
  const h1 = page.getByRole('heading', { level: 1 });
  await page.keyboard.press('p'); await expect(h1).toHaveText('Plan'); await expect(h1).toBeFocused();
  await page.keyboard.press('r'); await expect(h1).toHaveText('Review');
  await page.keyboard.press('t'); await expect(h1).toHaveText(plan.days[0].theme);
  await page.keyboard.press('Space'); await expect(page.locator('.block.now').getByRole('button', { name: 'Pause' })).toBeVisible();
  await page.keyboard.press('Space'); expect((await saved(page)).timer).toBeNull();
  await page.keyboard.press('j'); await expect(page.locator('.block').nth(0)).toBeFocused();
  await page.keyboard.press('j'); await expect(page.locator('.block').nth(1)).toBeFocused();
  await page.keyboard.press('Space'); expect((await saved(page)).timer.block).toBe(plan.days[0].blocks[1].id);
  await page.keyboard.press('Space');
  await page.keyboard.press('k'); await expect(page.locator('.block').nth(0)).toBeFocused();
  await page.keyboard.press('Shift+?'); await expect(page.getByRole('dialog', { name: 'Shortcuts' })).toBeVisible();
  await page.keyboard.press('p'); await expect(h1).toHaveText(plan.days[0].theme);
  await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.keyboard.press('ControlOrMeta+p'); await expect(h1).toHaveText(plan.days[0].theme);
  await page.goto('#/practice/nc-valid-palindrome');
  await page.getByLabel('Your code').press('End');
  await page.getByLabel('Your code').pressSequentially('t p r ? j');
  await expect(h1).toHaveText('Valid Palindrome');
  expect((await saved(page)).timer).toBeNull();
});

test('export, reset and import bring everything back', async ({ page }, info) => {
  await open(page, { day: 5, state: busy, hash: '#/settings' });
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export progress' }).click()]);
  expect(file.suggestedFilename()).toBe(`spring-ready-${date(5)}.json`);
  const path = info.outputPath('export.json'); await file.saveAs(path);
  const before = await saved(page);
  expect(before.lastExport).toBe(date(5));
  await page.getByRole('button', { name: 'Reset everything' }).click();
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await expect.poll(async () => Object.keys((await saved(page)).blocks).length).toBe(0);
  await page.getByLabel('Import file').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"nope":1}') });
  await expect(page.getByRole('alert')).toContainText("isn't a Spring Ready export");
  await page.getByLabel('Import file').setInputFiles(path);
  await expect(page.getByRole('region', { name: 'Import preview' })).toContainText(String(Object.keys(busy.blocks).length));
  expect(Object.keys((await saved(page)).blocks)).toHaveLength(0);
  await page.getByRole('button', { name: 'Replace' }).click();
  await expect.poll(() => saved(page)).toEqual({ ...JSON.parse(await readFile(path, 'utf8')).state });
  await expect(page.getByText('A copy from before the last import')).toBeVisible();
});

test('damaged data is kept and reported', async ({ page }) => {
  await page.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('spring-ready', '{"v":2,"blocks":{"d01'); } });
  await open(page);
  await expect(page.getByText("Your saved progress couldn't be read")).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('spring-ready:damaged'))).toContain('"d01');
});
test('blocked storage is reported and the site still works', async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } }); });
  await open(page);
  await expect(page.getByText('This browser is blocking storage')).toBeVisible();
  await page.locator('.check').first().check();
  await expect(page.locator('.block.now h2')).toHaveText(plan.days[0].blocks[1].title);
});

test('the theme choice holds with no flash after a reload', async ({ page }) => {
  await open(page, { hash: '#/settings' });
  await page.getByRole('button', { name: 'Dark' }).click();
  await page.addInitScript(() => { new MutationObserver(() => { if (document.body && !(window as never as { seen: string }).seen) (window as never as { seen?: string }).seen = document.documentElement.dataset.theme; }).observe(document, { childList: true, subtree: true }); });
  await page.reload();
  expect(await page.evaluate(() => (window as never as { seen?: string }).seen)).toBe('dark');
});

test('phone: bottom navigation reaches everything', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await open(page);
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Data C8' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Data C8');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('external links open safely and unknown addresses are handled', async ({ page }) => {
  await open(page, { hash: '#/course/cs61b' });
  const bad = await page.locator('a[href^="http"]').evaluateAll((as) => as.filter((a) => a.getAttribute('target') !== '_blank' || !a.getAttribute('rel')?.includes('noreferrer')).length);
  expect(bad).toBe(0);
  for (const h of ['#/lesson/nope', '#/practice/nope', '#/day/99', '#/course/nope', '#/checkpoint/nope', '#/what', '#/lesson/%E0%A4%A']) {
    await page.goto(h);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Nothing here');
  }
});

test.describe('offline', () => {
  test.use({ serviceWorkers: 'allow' });
  test('everything works offline after the first visit, under the subpath', async ({ page, context }) => {
    await page.goto('#/');
    await page.waitForFunction(() => navigator.serviceWorker.controller && navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('main h1')).toBeVisible();
    for (const h of [`#/lesson/${core.lessons.at(-1)!.id}`, '#/practice/first-methods', '#/plan', '#/review', '#/progress']) {
      await page.goto(h);
      await expect(page.locator('main h1')).toBeVisible(); await expect(page.locator('.skeleton, .empty')).toHaveCount(0);
    }
    expect(await page.evaluate(async () => (await fetch('./java-starter.zip')).status)).toBe(200);
  });
});
