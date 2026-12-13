// Halaman 404: tampil bila alamat yang dibuka tidak ada.
// Dibungkus SiteShell karena root layout tidak lagi memuat Navbar dan Footer (Fase 9)
import { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { SiteShell } from "@/components/SiteShell";

// Judul tab yang jelas; Next.js otomatis menambahkan noindex di halaman 404
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <SiteShell>
            <Container className="flex flex-1 flex-col items-start justify-center gap-4 py-24">
                <p className="text-sm font-medium uppercase tracking-widest text-sky-700 dark:text-sky-400">
                    404
                </p>
                <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
                <p className="text-zinc-600 dark:text-zinc-400">
                    The page you are looking for does not exist or has moved.
                </p>
                <div className="flex flex-wrap gap-3">
                    <ButtonLink href="/">Back to home</ButtonLink>
                    <ButtonLink href="/projects" variant="secondary">
                        See all projects
                    </ButtonLink> 
                </div>
            </Container>
        </SiteShell>
    );
}