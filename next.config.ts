import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Dashboard Keystatic mode GitHub membuka dev server lewat 127.0.0.1, bukan localhost (Fase9)
  // Tanpa ini, Next.js memblokir file JavaScript dev untuk alamat itu dan halaman tampil kosong.
  allowedDevOrigins: ["127.0.0.1"],
  partialPrefetching: true,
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
