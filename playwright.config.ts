import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3435";
export default defineConfig({
  testDir: "./tests",
  workers: 2,
  timeout: 60000,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3435",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
