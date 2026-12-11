import { defineConfig, devices } from "@playwright/test";

const PORTA = 4322;
/** Build de rascunhos do site de teste (spec site/previa-de-rascunhos). */
export const PORTA_RASCUNHOS = 4324;

export default defineConfig({
  testDir: "tests/navegador",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  reporter: process.env["CI"] ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORTA}`,
    ...devices["Desktop Chrome"],
  },
  webServer: [
    {
      command: `node tests/apoio/site-de-teste.ts ${PORTA}`,
      timeout: 180_000,
      url: `http://localhost:${PORTA}/`,
      reuseExistingServer: !process.env["CI"],
    },
    {
      command: `node tests/apoio/site-de-teste.ts ${PORTA_RASCUNHOS} --rascunhos`,
      timeout: 180_000,
      url: `http://localhost:${PORTA_RASCUNHOS}/`,
      reuseExistingServer: !process.env["CI"],
    },
  ],
});
