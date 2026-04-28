// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2, // runs tests in parallel
  use: {
    headless: false,
    browserName: 'chromium'
  },
});