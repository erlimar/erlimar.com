import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

for (const rota of ["/", "/nao-existe/"]) {
  test(`com movimento reduzido, nada anima em ${rota}`, async ({ page }) => {
    await page.goto(rota);
    const animados = await page.evaluate(() =>
      [...document.querySelectorAll("*")].flatMap((el) =>
        [null, "::before", "::after"].flatMap((pseudo) => {
          const cs = getComputedStyle(el, pseudo);
          const durs = [...cs.transitionDuration.split(","), ...cs.animationDuration.split(",")].map((d) => parseFloat(d) || 0);
          return durs.some((d) => d > 0) ? [`${el.tagName.toLowerCase()}${pseudo ?? ""}.${el.className}`] : [];
        }),
      ),
    );
    expect(animados).toEqual([]);
  });
}

test("os papéis tipográficos usam as famílias da marca", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCSS("font-family", /^Geist,/);
  await expect(page.locator(".rodape__assinatura")).toHaveCSS("font-family", /^"Geist Mono"/);
  const familiaProsa = await page.evaluate(() => {
    const p = document.createElement("div");
    p.className = "prosa";
    document.body.append(p);
    return getComputedStyle(p).fontFamily;
  });
  expect(familiaProsa).toMatch(/^Newsreader,/);
});
