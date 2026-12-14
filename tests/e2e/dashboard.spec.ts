// Uji dashboard konten Keystatic (Fase 9): terbuka, tetapi tidak boleh diindeks mesin pencari.
import { expect, test } from "@playwright/test";

test("content dashboard opens and is hidden from search engines", async ({ page }) => {
    const response = await page.goto("/keystatic");
    expect(response?.status()).toBe(200);

    // Tag noindex dari metadata layout dashboard
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
    // Menu dashboard tampil: tiga jenis konten yang bisa diedit
    for (const name of ["Profile", "Skills", "Projects"]) {
        await expect(page.getByRole("link", { name, exact: true }).first()).toBeVisible();
    }
});

test("robots.txt blocks the dashboard and its API", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /keystatic");
    expect(robots).toContain("Disallow: /api/");
});