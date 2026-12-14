// Konfigurasi dashboard konten Keystatic (Fase 9), terbuka di /keystatic.
// "singleton" = satu file JSON (Profile, Skills); "collection" = satu file per item (Projects).
// Label form ditulis dalam bahasa Inggris seperti isi website; batas jumlah item sama dengan
// aturan di scripts/check-content.ts.
import { collection, config, fields, singleton } from "@keystatic/core";

// Mode penyimpanan:
// - "github": tombol Save membuat commit ke repo GitHub (dipakai di status live, langka 6)
// - "local": tombol Save menulis file di laptop (npm run dev), lalu commit sendir
// Mode GitHub hanya aktif bila NEXT_PUBLIC_KEYSTATIC_STORAGE=github, supaya build di laptop
// dan GitHub Actions tidak membutuhkan rahasia GitHub App.
const storage = 
    process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github"
        ? { kind: "github" as const, repo: "rohid001/portfolio-website" as const }
        : { kind: "local" as const };

export default config({
    storage,
    ui: {
        brand: { name: "Portfolio content" },
    },
    singletons: {
        profile: singleton({
            label: "Profile",
            path: "content/profile",
            format: { data: "json" },
            schema: {
                name: fields.text({ label: "Full name", validation: { isRequired: true } }),
                shortName: fields.text({ label: "Short name", validation: { isRequired: true } }),
                roles: fields.array(fields.text({ label: "Role" }), {
                    label: "Roles shown in the hero",
                    itemLabel: (props) => props.value,
                    validation: { length: { min: 1, max: 4 } },
                }),
                tagline: fields.text({ label: "Tagline", multiline: true, validation: { isRequired: true } }),
                location: fields.text({ label: "Location" }),
                // Field gambar disimpan sebagai public/images/profile/photo.<ext>; nama file mengikuti nama field
                photo: fields.image({
                    label: "Profile photo",
                    description: "JPG or PNG, portrait orientation. Also used in the link preview image.",
                    directory: "public/images/profile",
                    publicPath: "/images/profile/",
                    validation: { isRequired: true },
                }),
                photoAlt: fields.text({
                    label: "Photo alt text",
                    description: "Describe the photo in at least 5 words, for screen readers."
                }),
                about: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
                    label: "About me",
                    itemLabel: (props) => props. value.slice(0, 60),
                    validation: { length: { min:2, max: 4 } },
                }),
                experience: fields.array(
                    fields.object({
                        organization: fields.text({ label: "Organization" }),
                        role: fields.text({ label: "Role" }),
                        period: fields.text({ label: "Period", description: "Example: May 2026 - Jul 2026" }),
                        highlights: fields.array(fields.text({ label: "Highlight" }), {
                            label: "Highlights",
                            itemLabel: (props) => props.value,
                        }),
                    }),
                    {
                        label: "Experience",
                        itemLabel: (props) => `${props.fields.role.value} · ${props.fields.organization.value}`,
                    },
                ),
                education: fields.array(
                    fields.object({
                        school: fields.text({ label: "School" }),
                        degree: fields.text({ label: "Degree" }),
                        period: fields.text({ label: "Period", description: "Example: Oct 2020 - Feb 2025" }),
                    }),
                    { label: "Education", itemLabel: (props) => props.fields.school.value },
                ),
                publications: fields.array(
                    fields.object({
                        title: fields.text({ label: "Title" }),
                        venue: fields.text({ label: "Journal or venue" }),
                        year: fields.integer({ label: "Year", validation: { isRequired: true } }),
                        url: fields.text({ label: "Link (https://...)" }),
                    }),
                    { label: "Publications", itemLabel: (props) => props.fields.title.value },
                ),
                availability: fields.text({
                    label: "Availability",
                    description: "One sentence in the Contact section (max 25 words).",
                    multiline: true,
                }),
                email: fields.text({ label: "Email", validation: { isRequired: true } }),
                githubUsername: fields.text({ label: "Github username" }),
                socials: fields.array(
                    fields.object({
                        label: fields.text({ label: "Label", description: "Example: LinkedIn" }),
                        url: fields.text({ label: "Link (https://...)" }),
                    }),
                    { label: "Scoial links", itemLabel: (props) => props.fields.label.value },
                ),
                // CV tetap diganti lewat Git (Fase 6), supaya alamat dan nama file PDF tidak berubah
                cv: fields.object(
                    {
                        url: fields.text({ label: "CV path", description: "File in public/cv e.g /cv/rohid-aji-sunan-cv.pdf" }),
                        update: fields.text({ label: "Last updated", description: "Example: Dec 2026" }),
                    },
                    { label: "CV" },
                ),
            },
        }),
        skills: singleton({
            label: "Skills",
            path: "content/skills",
            format: { data: "json" },
            schema: {
                groups: fields.array(
                    fields.object({
                        name: fields.text({ label: "Group name" }),
                        skills: fields.array(fields.text({ label: "Skill" }), {
                            label: "Skills",
                            itemLabel: (props) => props.value,
                            validation: { length: { min: 3, max: 6 } },
                        }),
                    }),
                    { label: "Skill groups", itemLabel: (props) => props.fields.name.value },
                ),
            },
        }),
    },
    collections: {
        // Satu file JSON per project: content/projects/<slug>.json
        projects:collection({
            label: "Projects",
            path: "content/projects/*",
            format: { data: "json" },
            slugField: "title",
            columns: ["title", "order", "featured"],
            schema: {
                // Judul + slug: slug menjadi nama file dan alaamt halaman /projects/<slug>
                title: fields.slug({
                    name: { label: "Title", validation: { isRequired: true } },
                    slug: {
                        label: "Slug (URL)",
                        description: "Lowercase words joined by hyphens. Changing it changes the page URL.",
                    },

                }),
                order: fields.integer({
                    label: "Order",
                    description: "Smaller numbers appear first on the website.",
                    validation: { isRequired: true, min: 1 },
                }),
                category: fields.select({
                    label: "Category",
                    options: [
                        { label: "Data Analysis", value: "Data Analysis" },
                        { label: "Data Science", value: "Data Science" },
                        { label: "Data Engineering", value: "Data Engineering"},
                        { label: "AI Engineering", value: "AI Engineering" },
                    ],
                    defaultValue: "Data Analysis",
                }),
                year: fields.integer({ label: "Year", validation: { isRequired: true, min: 2020, max: 2100 } }),
                featured: fields.checkbox({ label: "Show in the Home page", description: "Keep 3-4 featured projects." }),
                summary: fields.text({ label: "Summary", description: "One sentence for the card (max 25 words).", multiline: true }),
                problem: fields.text({ label: "The problem", description: "Max 40 words.", multiline: true }),
                approach: fields.array(fields.text({ label: "Step", multiline: true }), {
                    label: "What I did",
                    itemLabel: (props) => props.value,
                    validation: { length: { min: 2, max: 4 } },
                }),
                results: fields.array(fields.text({ label: "Result", multiline: true }), {
                    label: "Results",
                    description: "Include numbers where you can.",
                    itemLabel: (props) => props.value,
                    validation: { length: { min: 2, max: 3 } },
                }),
                highlights: fields.array(
                    fields.object({
                        value: fields.text({ label: "Value", description: "Example: 97%" }),
                        label: fields.text({ label: "Label", description: "Example: one-time buyers" }),
                    }),
                    {
                        label: "Highlighs (big numbers on the card)",
                        itemLabel: (props) => `${props.fields.value.value} ${props.fields.label.value}`,
                        validation: { length: { min: 1, max: 3 } },
                    },
                ),
                stack: fields.array(fields.text({ label: "Tool" }), {
                    label: "Tech stak",
                    itemLabel: (props) => props.value,
                    validation: { length: { min: 1 } },
                }),
                githubRepo: fields.text({
                    label: "GitHub repository name",
                    description: "Only the name, e.g. olist-sql-dashboard. Leave empty for a private project.",
                }),
                liveUrl: fields.url({ label: "Live demo or dashboard link (optional)" }),
                // Disimpan sebagai public/images/projects/<slug>/image.<ext>
                image: fields.image({
                    label: "Screenshot (optional)",
                    directory: "public/images/projects",
                    publicPath: "/images/projects/",
                }),
                imageAlt: fields.text({
                    label: "Screenshot alt text",
                    description: "Describe the screenshot in at least 5 words. Leave empty if there is no screenshot.",
                }),
            },
        }),
    },
});