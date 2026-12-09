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
    command: `node tests/apoio/site-de-teste.ts ${PORTA}`,
    timeout: 180_000,
    url: `http://localhost:${PORTA}/`,
    reuseExistingServer: !process.env["CI"],
  },
});
