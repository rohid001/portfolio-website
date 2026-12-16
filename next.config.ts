import type { NextConfig } from "next";

// Alamat lama website sebelum Fase 9b. Tetap dipasang di Vercel supaya link lama tidak rusak,
// lalu setiap kunjungan ke alamat ini dialihkan permanen ke alamat baru (site.url)
const OLD_HOST = "portfolio-website-nu-eight-10.vercel.app"
const NEW_URL = "https://rohidajisunan.vercel.app"

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Dashboard Keystatic mode GitHub membuka dev server lewat 127.0.0.1, bukan localhost (Fase9)
  // Tanpa ini, Next.js memblokir file JavaScript dev untuk alamat itu dan halaman tampil kosong.
  allowedDevOrigins: ["127.0.0.1"],
  partialPrefetching: true,
  // Pengalihan permanen (308) dari alamat lama ke alamat baru, halaman per halaman
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: OLD_HOST }],
        destination: `${NEW_URL}/:path*`,
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
