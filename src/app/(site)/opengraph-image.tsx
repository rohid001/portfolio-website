// Gambar preview 1200x630 saat link website dibagikan (LinkedIn, Whatsapp, X).
// Dibuat dari kode saat build, jadi selalu sesuai isi profile.ts
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export const alt = `${profile.name}: ${profile.roles.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Foto profil dibaca sekali saat build, lalu disisipkan sebagai data URL (Fase 7b)
const photoData = await readFile(join(process.cwd(), "public", profile.photo.src), "base64");
// Jenis gambar mengikuti ekstensi file, karena foto baru dari dashboard bisa JPG atau PNG (Fase 9)
const photoType = profile.photo.src.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg"
const photoSrc = `data:${photoType};base64,${photoData}`;

export default function OpengraphImage() {
    return new ImageResponse(
        (
            // Satori (mesin ImageResponse) hanya mendukung flexbox: setiap div berisi > 1 child wajib display: flex
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 80,
                    background: "#09090b", // zinc-950
                    color: "#fafafa", // zinc-50
                }}
            >
                {/* Baris atas: teks di kiri, foto di kanan */}
                <div style={{ display: "flex", justifyContent: "space-between", gap: 48 }}>
                    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                        <div style={{ fontSize: 24, color: "#38bdf8", letterSpacing: 1 }}>
                            {profile.roles.join(" · ").toUpperCase()}
                        </div>
                        <div style={{ marginTop: 24, fontSize: 76 }}>{profile.name}</div>
                        <div style={{ marginTop: 24, fontSize: 34, color: "#a1a1aa" }}>
                            {profile.tagline}
                        </div>
                    </div>
                    {/* Ukuran 240x320 mengikuti rasio foto asli 3:4 */}
                    <img src={photoSrc} alt="" width={240} height={320} style={{ borderRadius: 24 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#a1a1aa" }}>
                    <div>{profile.location}</div>
                    <div>{site.url.replace("https://", "")}</div>
                </div>
            </div>
        ),
        { ...size },
    );
}