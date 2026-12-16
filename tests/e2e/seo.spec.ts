// Uji SEO dari Fase 6, robots.txt, sitemap, dan tag Open Graph.
import { expect, test } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { site } from "../../src/content/site";

test("robots.txt points to a sitemap that lists every page", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain(`Sitemap: ${site.url}/sitemap.xml`);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    // Home + Projects + satu halaman per case study
    expect(urls).toHaveLength(projects.length + 2);

    // Setiap alamat di sitemap benar-benar terbuka (dicek di server lokal)
    for (const url of urls) {
        const path = url.replace(site.url, "") || "/";
        expect((await request.get(path)).status(), path).toBe(200);
    }
});

test("each case study has its own Open Graph image", async ({ page }) => {
    const project = projects[0];
    await page.goto(`/projects/${project.slug}`);

    const ogImage = page.locator('meta[property="og:image"]');
    await expect(ogImage).toHaveAttribute("content", new RegExp(`/projects/${project.slug}/opengraph-image`));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site.url}/projects/${project.slug}`);
});

test("the old address redirects to the same page on the new address", async ({ request }) => {
    // Header Host meniru kunjungan ke alamat lama (Fase 9b)
    const response = await request.get("/projects?filter=all", {
        headers: { host: "portfolio-website-nu-eight-10.vercel.app" },
        maxRedirects: 0,
    });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe(`${site.url}/projects?filter=all`);
});