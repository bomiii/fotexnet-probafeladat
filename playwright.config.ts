import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000', // IDE KELL A BASE URL
    trace: 'on-first-retry',
    headless: false, // fejlesztéshez látni a böngészőt
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Indítsa el a dev szervert automatikusan a teszt előtt */
  webServer: {
    command: 'npm run dev',          // Next.js dev server
    url: 'http://localhost:3000',
    reuseExistingServer: true,       // ha már fut, ne indítsa újra
  },
});
