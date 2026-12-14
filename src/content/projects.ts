// Daftar project untuk halaman Projects dan case study (Fase 4).
// Mulai Fase 9 setiap project disimpan sebagai content/projects/<slug>.json dan diedit lewat
// dashboard /keystatic. Nama file = slug, field "order" = urutan tampil.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { text, textList, type JsonText } from "../lib/content-json.ts";
import { withImageSize } from "../lib/image-size.ts";
import type { Project, ProjectCategory } from "../types/content.ts";

// Bentuk satu file project seperti yang ditulis Keystatic: field yang dikosongkan
// (repo, link demo, screenshot, teks) tidak ditulis sama sekali.

type ProjectFile = {
  title?: JsonText;
  order?: number | null;
  category?: JsonText;
  year?: number | null;
  featured?: boolean;
  summary?: JsonText;
  problem?: JsonText;
  approach?: JsonText[];
  results?: JsonText[];
  highlights?: { value?: JsonText; label?: JsonText }[];
  stack?: JsonText[];
  githubRepo?: JsonText;
  liveUrl?: JsonText;
  image?: JsonText;
  imageAlt: JsonText;
};

const PROJECT_DIR = join(process.cwd(), "content", "projects");
const CATEGORIES: ProjectCategory[] = ["Data Analysis", "Data Science", "Data Engineering", "AI Engineering"];

// Mengubah satu file JSON menjadi Project yang dipakai komponen
function toProject(slug: string, file: ProjectFile): Project {
  const category = CATEGORIES.find((item) => item === file.category);
  if (!category) {
    // Gagal saat build lebih baik daripada halaman tampil dengan kategori yang salah
    throw new Error(`project.${slug}: unknown category "${file.category}"`);
  }
  const githubRepo = text(file.githubRepo);
  const liveUrl = text(file.liveUrl);
  const image = text(file.image);
  return {
    slug,
    title: text(file.title),
    category,
    year: file.year ?? 0,
    featured: file.featured ?? false,
    summary: text(file.summary),
    problem: text(file.problem),
    approach: textList(file.approach),
    results: textList(file.results),
    highlights: (file.highlights ?? []).map((item) => ({ value: text(item.value), label: text(item.label) })),
    stack: textList(file.stack),
    githubRepo: githubRepo === "" ? null : githubRepo,
    liveUrl: liveUrl === "" ? undefined: liveUrl,
    image: image === "" ? undefined : withImageSize(image, text(file.imageAlt)),
  };
}

// Membaca semua file .json di content/projects, lalu mengurutkan berdasarkan "order"
const files = readdirSync(PROJECT_DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => ({
      slug: name.replace(/\.json$/, ""),
      file: JSON.parse(readFileSync(join(PROJECT_DIR, name), "utf-8")) as ProjectFile,
    }))
    .sort((a, b) => (a.file.order ?? 0) - (b.file.order ?? 0));

export const projects: Project[] = files.map(({ slug, file }) => toProject(slug, file))