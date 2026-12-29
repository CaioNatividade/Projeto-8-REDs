import { defineConfig, devices } from '@playwright/test';

const FRONT = 'http://localhost:4173';
const API = 'http://localhost:3100';
const SAIDA = 'node_modules/.e2e';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  globalTeardown: './e2e/encerrar.ts',
  use: { baseURL: FRONT, trace: 'retain-on-failure', locale: 'pt-BR' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    {
      name: 'mobile',
      use: { ...devices['iPhone 14'], viewport: { width: 390, height: 844 } },
    },
  ],
  // Sempre servidores próprios: nunca os de desenvolvimento que já estejam no ar.
  webServer: [
    {
      command: 'sh e2e/iniciar-api.sh',
      url: `${API}/health`,
      timeout: 180_000,
      reuseExistingServer: false,
    },
    {
      command: `npx vite build --outDir ${SAIDA} && npx vite preview --outDir ${SAIDA} --port 4173 --strictPort`,
      url: FRONT,
      env: { VITE_API_URL: API },
      reuseExistingServer: false,
    },
  ],
});
