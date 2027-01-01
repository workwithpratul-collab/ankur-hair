import { defineConfig } from "@playwright/test";
const all = process.env.ENGINES === "1";
export default defineConfig({
  testDir: "tests", timeout: 90_000, retries: process.env.CI ? 1 : 0, fullyParallel: true,
  use: { baseURL: "http://localhost:4173/", launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {} },
  projects: (all ? /** @type {const} */ (["webkit", "firefox"]) : /** @type {const} */ (["chromium"])).map((n) => ({ name: n, use: { browserName: n } })),
  webServer: { command: "npx vite build && npx vite preview --port 4173", url: "http://localhost:4173/", timeout: 90_000, reuseExistingServer: !process.env.CI },
});
