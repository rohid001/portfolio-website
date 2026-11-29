// Uji Home seperti yang dilakukan HR: lihat nama, unduh CV, salin email, pakai keyboard.
import { expect, test } from "@playwright/test";
import { profile } from "../../src/content/profile";

test("shows the name and a working CV download", async ({ page, request }) => {
    await page.goto("/");

    

    await expect(page.getByRole("heading", { level: 1 })).toContainText(profile.shortName);

    const cvLink = page.getByRole("link", { name: "Download CV" }).first();
    await expect(cvLink).toHaveAttribute("href", profile.cv.url);

    // File PDF-nya benar-benar ada di server, bukan link mati
    const response = await request.get(profile.cv.url);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("shows the profile photo with a description", async ({ page }) => {
    await page.goto("/");

    const photo = page.getByRole("img", { name: profile.photo.alt });
    await expect(photo).toBeVisible();
    // Foto sudah termuat penuh (naturalWidth 0 berarti gambar rusak atau gagal diunduh)
    expect(await photo.evaluate((img: HTMLImageElement) => 
    img.naturalWidth)).toBeGreaterThan(0);
});

test("copies the email address to the clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/#contact");

    const button = page.getByRole("button", { name: "Copy email" });
    await button.click();

    await expect(page.getByRole("button", { name: "Copied!" })).toBeVisible();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe(profile.email);
});

test("lets keyboard users skip straight to the content", async ({ page, isMobile }) => {
    // Perangkat sentuh tidak memakai tombol Tab
    test.skip(isMobile, "keyboard test only on desktop");
    await page.goto("/");

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
});

// Animasi kartu (Fase 7b): diputar untuk pengunjung biasa, tidak untuk yang memilih "kurangi animasi"
test.describe("project card animation", () => {
    test("fades cards in while scrolling", async ({ page }) => {
        await page.goto("/");
        await expect(page.locator("article").first()).toHaveCSS("animation-name", "reveal");
    });

    test.describe("for visitors who prefer less motion", () => {
        // Meniru pengaturan "kurangi animasi" di sistem operasi pengunjung
        test.use({ reducedMotion: "reduce" });

        test("keeps card still", async ({ page }) => {
            await page.goto("/");
            await expect(page.locator("article").first()).toHaveCSS("animation-name", "none");
        });
    });
});