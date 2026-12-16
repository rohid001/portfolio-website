// Pengaturan SEO untuk seluruh website (Fase 6)
// Bila nanti memakai domain sendiri, cukup ganti url di sini.
import { profile } from "./profile.ts";

export const site = {
    // Alamat utama website (Fase 9b). Alamat lama dialihkan ke sini di next.config.ts
    url: "https://rohidajisunan.vercel.app",
    title: `${profile.name} | Data Portfolio`,
    description: "Data analyst, data scientist, and data engineer in Malang, Indonesia. Case studies of data pipelines, dashboards, and AI projects, explained in plain English.",
    locale: "en_US",
    // Kode verifikasi Google Search Console (Langkah 8); kosongkan bila belum ada
    googleSiteVerification: "-LolHDLMNgmwXe9byfknayGisDjGSJ5xVS1AGDi87dQ",
};