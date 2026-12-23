import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
    features: 'features/*.feature',
    steps: 'steps/*.ts',
});

export default defineConfig({
    testDir,
    timeout: 60000,
    reporter: [['html', { open: 'never' }], ['list']],
    use: {
        screenshot: 'only-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});