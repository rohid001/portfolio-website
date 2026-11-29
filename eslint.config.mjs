import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
  // Gambar preview (opengraph-image) dibuat ImageResponse saat build, bukan oleh browser,
  // jadi <img> biasa memang wajib di sini. Aturan bawaan sebenarnya mengecualikan file ini,
  // tetapi pengecualiannya gagal di Windows karena path-nya memakai "\".
  files: ["src/app/**/opengraph-image.tsx"],
  rules: {"@next/next/no-img-element": "off"},
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
