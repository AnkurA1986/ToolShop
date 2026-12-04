import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    trace: 'on-first-retry',
    baseURL:'https://practicesoftwaretesting.com/'
  },

  projects: [
    {
      name:'setup',
      testMatch:/newUserRegistration\.spec\.ts/,
    },
    {
      name: 'chromium',
      testIgnore: /newUserRegistration\.spec\.ts/,
      use: { 
        ...devices['Desktop Chrome'],
        //browserName:'chromium',
        headless:false,
        viewport:null,
        deviceScaleFactor:undefined, //required when viewport is null
        launchOptions:{args:['--start-maximized']},
        },
       dependencies: ['setup'],
    },
],
});
