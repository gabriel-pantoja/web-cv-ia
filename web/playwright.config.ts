import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173';

// Testa o site exportado em out/: rode `npm run build` antes.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { baseURL: url },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run start -- --listen 4173',
    url,
    reuseExistingServer: false,
  },
});
