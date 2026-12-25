import { defineConfig } from "@playwright/test";

const port = 6006;

export default defineConfig({
  testDir: "./tests/visual",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  // Compare every pixel exactly: the pages are small and fully deterministic.
  expect: { toHaveScreenshot: { maxDiffPixels: 0, threshold: 0 } },
  use: {
    baseURL: `http://localhost:${port}`,
    browserName: "chromium",
    viewport: { width: 800, height: 640 },
  },
  webServer: {
    command: `yarn storybook --ci`,
    url: `http://localhost:${port}/index.json`,
    reuseExistingServer: !process.env.CI,
  },
});
