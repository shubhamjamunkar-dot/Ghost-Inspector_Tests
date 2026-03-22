import { chromium, defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
const config = ({
  testDir: './tests',
  use: {
    browserName : 'chromium'

  }

});
module.exports = config;