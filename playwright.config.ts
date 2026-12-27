import { defineConfig } from '@playwright/test';

/** Runs against the built site, served under /spring-ready/ the way GitHub Pages does. Build first: npm run build. */
const PORT = Number(process.env.E2E_PORT ?? 4173);
export default defineConfig({
  testDir: 'tests/e2e', fullyParallel: true, forbidOnly: !!process.env.CI, retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 4 : '75%', timeout: 20_000, expect: { timeout: 5_000 }, reporter: process.env.CI ? 'github' : 'line',
  use: { baseURL: `http://localhost:${PORT}/spring-ready/`, timezoneId: 'America/Los_Angeles', locale: 'en-US', serviceWorkers: 'block', trace: 'retain-on-failure', channel: process.env.E2E_CHANNEL || undefined },
  webServer: { command: `node tests/serve.mjs ${PORT}`, url: `http://localhost:${PORT}/spring-ready/`, reuseExistingServer: !process.env.CI },
});
