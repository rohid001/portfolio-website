// Data profil: dipakai di Hero, about, Contact, dan metadata website.
// Mulai Fase 9 isinya disimpan di content/profile.json dan diedit lewat dashboard /keystatic.
// File ini membaca JSON tersebut lalu menyusunnya menjadi bentuk Profile yang dipakai komponen.
import data from "../../content/profile.json" with { type: "json" };
import { text, textList, type JsonText } from "../lib/content-json.ts";
import { withImageSize } from "../lib/image-size.ts";
import type { Profile } from "../types/content.ts";

// Bentuk profile.json seperti yang ditulis Keystatic: semua teks boleh hilang (field dikosongkan)
type ProfileFile = {
    name?: JsonText;
    shortName?: JsonText;
    roles?: JsonText[];
    tagline?: JsonText;
    location?: JsonText;
    photo?: JsonText;
    photoAlt?: JsonText;
    about?: JsonText[];
    experience?: { organization?: JsonText; role?: JsonText; period?: JsonText; highlights?: JsonText[] }[];
    education?: { school?: JsonText; degree?: JsonText; period?: JsonText }[];
    publications?: { title?: JsonText; venue?: JsonText; year?: number | null; url?: JsonText }[];
    availability?: JsonText;
    email?: JsonText;
    githubUsername?: JsonText;
    socials?: { label?: JsonText; url?:JsonText }[];
    cv?: { url?: JsonText; update?: JsonText };
};

// Variabel bertipe: TypeScript tetap memeriksa bentuk JSON saat typecheck
const file: ProfileFile = data;

export const profile: Profile = {
    name: text(file.name),
    shortName: text(file.shortName),
    roles: textList(file.roles),
    tagline: text(file.tagline),
    location: text(file.location),
    about: textList(file.about),
    email: text(file.email),
    githubUsername: text(file.githubUsername),
    socials: (file.socials ?? []).map((link) => ({ label: text(link.label), url: text(link.url) })),
    education: (file.education ?? []).map((item) => ({
        school: text(item.school),
        degree: text(item.degree),
        period: text(item.period),
    })),
    experience: (file.experience ?? []).map((job) => ({
        organization: text(job.organization),
        role: text(job.role),
        period: text(job.period),
        highlights: textList(job.highlights),
    })),
    publications: (file.publications ?? []).map((pub) => ({
        title: text(pub.title),
        venue: text(pub.venue),
        year: pub.year ?? 0,
        url: text(pub.url),
    })),
    availability: text(file.availability),
    cv: {
        url: text(file.cv?.url),
        update: text(file.cv?.update),
    },
    // Lebar dan tinggi foto dibaca dari file gambarnya
    photo: withImageSize(text(file.photo), text(file.photoAlt)),
};