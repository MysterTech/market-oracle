import { expect, test } from "@playwright/test";

test.describe("Market Oracle visual capture", () => {
  test("desktop oracle feed", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1220 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /What matters to your India book right now\./i })
    ).toBeVisible();
    await expect(page.getByTestId("oracle-stack")).toBeVisible();

    await page.screenshot({
      path: "test-results/oracle-feed-desktop.png",
      fullPage: true,
    });
  });

  test("mobile oracle feed", async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto("/");

    await expect(page.getByTestId("mobile-feed-tab")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /What matters to your India book right now\./i })
    ).toBeVisible();

    await page.screenshot({
      path: "test-results/oracle-feed-mobile.png",
      fullPage: true,
    });
  });

  test("desktop impact lens", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1220 });
    await page.goto("/");

    await page.getByTestId("signal-card-brent-aviation-paints").click();

    const desktopLens = page.getByTestId("impact-lens").first();

    await expect(desktopLens).toBeVisible();
    await expect(
      desktopLens.getByRole("heading", {
        name: /Brent closes above \$88; input-cost stress is back on Indian aviation and paints/i,
      })
    ).toBeVisible();
    await expect(desktopLens.getByText(/Causal Field/i)).toBeVisible();

    await page.screenshot({
      path: "test-results/oracle-impact-lens.png",
      fullPage: true,
    });
  });

  test("portfolio page", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1220 });
    await page.goto("/portfolio");

    await expect(
      page.getByRole("heading", {
        name: /Positioning, concentration, and which India signals can move the book\./i,
      })
    ).toBeVisible();
    await expect(page.getByText(/Holding Ledger/i)).toBeVisible();

    await page.screenshot({
      path: "test-results/oracle-portfolio-page.png",
      fullPage: true,
    });
  });
});
