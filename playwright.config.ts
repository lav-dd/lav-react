import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: "http://localhost:4173",
    // 入っているChromiumを使うとき: PLAYWRIGHT_CHROMIUM=/path/to/chromium npm test
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM },
  },
  webServer: {
    // vite preview は、どのページにもトップページのHTMLを返すので使わない
    command: "npx react-router build && npx sirv build/client --port 4173",
    port: 4173,
    reuseExistingServer: false,
  },
});
