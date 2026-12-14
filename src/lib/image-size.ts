// Membaca ukuran asli gambar di folder public/ (Fase 9).
// Dashboard hanya menyimpan alamat gambar dan teks alt; lebar dan tinggi dihitung di sini
// supaya next/image tetap tahu rasio gambar tanpa perlu diisi manual.
// Import relatif + ekstensi .ts supaya file ini juga bisa dipakai script Node (check-content).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { imageSize } from "image-size";
import type { ProjectImage } from "../types/content";

export function withImageSize(src: string, alt: string): ProjectImage {
    try {
        const { width, height } = imageSize(readFileSync(join(process.cwd(), "public", src)));
        return { src, alt, width, height };
    } catch {
        // File tidak ada atau rusak: ukuran 0, lalu check-content melaporkan "file not found"
        return { src, alt, width: 0, height: 0 };
    }
        
}