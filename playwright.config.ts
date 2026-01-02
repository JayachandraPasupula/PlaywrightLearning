import { defineConfig, devices } from '@playwright/test';
import { loadEnvironmentConfig, printEnvironmentConfig } from './src/config/environment';

/**
 * Playwright configuration for SauceDemo automation framework
 * Supports multiple environments: development, staging, production, test
 * See https://playwright.dev/docs/test-configuration.
 */

// Load environment configuration
const envConfig = loadEnvironmentConfig();

// Print environment configuration for debugging
if (envConfig.verbose || process.env.CI) {
  printEnvironmentConfig(envConfig);
}

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry based on environment */
  retries: process.env.CI ? envConfig.retries : envConfig.retries,
  
  /* Parallel workers based on environment */
  workers: process.env.CI ? 1 : envConfig.workers,
  
  /* Global timeout from environment */
  timeout: envConfig.timeout,
  
  /* Expect timeout */
  expect: {
    timeout: 5000,
  },
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL from environment configuration */
    baseURL: envConfig.baseUrl,
    
    /* Collect trace based on environment */
    trace: envConfig.traceOnFailure ? 'on-first-retry' : 'off',
    
    /* Screenshot on failure based on environment */
    screenshot: envConfig.screenshotOnFailure ? 'only-on-failure' : 'off',
    
    /* Video on failure based on environment */
    video: envConfig.videoOnFailure ? 'retain-on-failure' : 'off',
    
    /* Viewport */
    viewport: { width: 1280, height: 720 },
    
    /* Slow motion for debugging (development mode) */
    slowMo: envConfig.slowMo,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        headless: envConfig.headless,
      },
    },

    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        headless: envConfig.headless,
      },
    },

    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        headless: envConfig.headless,
      },
    },

    /* Test against mobile viewports */
    {
      name: 'Mobile Chrome',
      use: { 
        ...devices['Pixel 5'],
        headless: envConfig.headless,
      },
    },
    {
      name: 'Mobile Safari',
      use: { 
        ...devices['iPhone 12'],
        headless: envConfig.headless,
      },
    },
  ],
});
