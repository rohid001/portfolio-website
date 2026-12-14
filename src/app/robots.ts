// Aturan untuk crawler mesin pencari, tersedia di /robots.txt.
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
    return {
        // Semua halaman publik boleh dibaca: dashboard konten dan API-nya tidak (Fase 9)
        rules: { userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/"] },
        sitemap: `${site.url}/sitemap.xml`,
    };
}
