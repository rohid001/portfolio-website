// Bagian pembuka Home: siapa Rohid, apa yang dikerjakan, dan bukti singkat dalam angka.
import Image  from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { getPortfolioStats } from "@/lib/stats";

export function Hero() {
    const stats = getPortfolioStats(projects, profile.publications.length);

    return (
        // isolate: lapisan latar (-z-10) tetap di belakang isi Hero, tidak ikut ke bagian lain halaman
        <section className="relative isolate overflow-hidden">
            {/* Latar Hero: dua gradasi warna lembut, dibuat dengan CSS (tanpa file gambar).
             Hanya hiasan, jadi disembunyikan dari pembaca layar */}
            <div aria-hidden="true" className="absolute inset-0 -z-10">
                {/* Cahaya utama di belakang foto, supaya mata tertuju ke foto */}
                <div className="absolute -top-16 right-[-10%] h-144 w-xl bg-radial from-sky-200/50 to-transparent to-70% md:right-0 dark:from-sky-500/20" />
                {/* Cahaya kedua yang lebih tipis di kiri, menyeimbangkan warna */}
                <div className="absolute top-1/3 -left-48 h-112 w-md bg-radial from-indigo-200/50 to-transparent to-70% dark:from-indigo-500/15" />
            </div>
            <Container className="py-20 sm:py-28">
                {/* Dua kolom di layar lebar (teks kiri, foto kanan); di HP foot tampil di atas teks */}
                <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-widest text-sky-700 dark:text-sky-400">
                            {profile.roles.join(" · ")}
                        </p>
                        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
                            Hi, I&apos;m {profile.shortName}.
                        </h1>
                        <p className="mt-5 max-w-2xl text-lg text-zinc-600 sm:text-xl dark:text-zinc-400">
                            {profile.tagline}
                        </p>
                        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                            Based in {profile.location}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <ButtonLink href="/projects">View projects</ButtonLink>
                            <ButtonLink href={profile.cv.url} variant="secondary" external>Download CV</ButtonLink>
                            <ButtonLink href="/#contact" variant="secondary">Contact me</ButtonLink>
                        </div>

                        {/* Angka ringkas: label (dt) ditaruh di bawah angka (dd) lewat flex-col-reverse */}
                        <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-zinc-200 pt-8 dark:border-zinc-800">
                            {stats.map((stat) => (
                                <div key={stat.label} className="flex flex-col-reverse gap-1">
                                    <dt className="text-sm text-zinc-600 dark:text-zinc-400">{stat.label}</dt>
                                    <dd className="font-mono text-3xl font-semibold">{stat.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* preload: foto ada di layar pertama, jadi diunduh paling awal (penting untuk skor LCP). Sizes: lebar foto yang tampil, supaya browser tidak mengunduh yang terlalu besar */}
                    <Image 
                        src={profile.photo.src}
                        alt={profile.photo.alt}
                        width={profile.photo.width}
                        height={profile.photo.height}
                        preload
                        sizes="(min-width: 1024px) 288px, (min-width: 768px) 240px, 160px"
                        className="h-auto w-40 shrink-0 rounded-2xl border border-zinc-200 md:w-60 lg:w-72 dark:border-zinc-800"
                    />
                </div>
            </Container>
        </section>
    );
}