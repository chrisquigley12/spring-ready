import { readFileSync } from 'node:fs';
import { expect, test as base, type Page } from '@playwright/test';
import type { Core } from '../../scripts/schema.ts';

export const core = JSON.parse(readFileSync('src/generated/core.json', 'utf8')) as Core;
export const plan = core.plan;
/** Day n as a date. Day 1 is December 26, 2026. */
export const date = (n: number) => new Date(Date.parse(plan.start) + (n - 1) * 864e5).toISOString().slice(0, 10);
export const blocksDone = (days: number[], skip: string[] = []) => Object.fromEntries(days.flatMap((n) =>
  plan.days[n - 1].blocks.filter((b) => !skip.includes(b.id)).map((b) => [b.id, { done: date(n), seconds: b.minutes * 60 }])));
export const solve = (d: string, outcome = 'alone') => ({ recorded: true, checked: true, solves: [{ date: d, outcome, seconds: 300 }] });

export interface Open { day?: number; on?: string; at?: string; state?: object; hash?: string }
/** Opens the site at a fixed local time with this saved state. The clock runs on from there. */
export async function open(page: Page, { day = 1, on, at = '09:00:00', state, hash = '#/' }: Open = {}) {
  await page.clock.install({ time: new Date(`${on ?? date(day)}T${at}-08:00`) });
  if (state) await page.addInitScript((s) => { if (!localStorage.getItem('spring-ready')) localStorage.setItem('spring-ready', s); }, JSON.stringify({ v: 2, firstUse: plan.start, ...state }));
  await page.goto(hash);
  await expect(page.locator('main h1')).toBeVisible();
}
export const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('spring-ready')!));
export const noSideScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

/** Any uncaught error on any page fails the test. */
export const test = base.extend<{ quiet: void }>({
  quiet: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await use();
    expect(errors).toEqual([]);
  }, { auto: true }],
});
export { expect };
