import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

const env = (process.env.ENVIRONMENT || 'qa').trim();
dotenv.config({ path: path.resolve(__dirname, `.env.${env}`) });

export default defineConfig({
  timeout: 30000,
  expect: { timeout: 10000 },
  globalSetup: require.resolve('./global-setup.ts'),
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  workers: 1,
  projects: [
    {
      name: 'api',
      testMatch: 'tests/*.test.ts',
      use: {
        baseURL: 'https://pokeapi.co/api/v2',
        extraHTTPHeaders: { 'Accept': 'application/json' },
      },
    },
    {
      name: 'web',
      testMatch: 'tests/web/*.test.ts',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
      },
    },
  ],
});
