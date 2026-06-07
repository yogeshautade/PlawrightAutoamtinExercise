// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  
  testDir: './tests',
  timeout: 30 * 1000,   // ✅ 40 seconds
  reporter: 'html',
 
  expect:{
    timeout:5000
  },
  use: {
  //  browserName: 'firefox',    // fire fox
      browserName: 'chromium',   // chrome
   //   browserName: 'webkit',     // for safari
      headless: false,
      screenshot:'off',
      trace:'off',
      retries: 0,

  },
});