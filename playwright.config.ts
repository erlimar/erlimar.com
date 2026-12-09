import { defineConfig, devices } from "@playwright/test";

const PORTA = 4322;

export default defineConfig({
  testDir: "tests/navegador",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  reporter: process.env["CI"] ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORTA}`,
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: `npx astro preview --port ${PORTA} --ignore-lock`,
    url: `http://localhost:${PORTA}/`,
    reuseExistingServer: !process.env["CI"],
  },
});
