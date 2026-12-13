// Kerangka halaman publik: skip link, Navbar, isi halaman, dan Footer.
// Dipakai layout grup (site) dan halaman 404, tetapi tidak dipakai dashboard /keystatic.
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
    return (
        <>
            {/* Link tersembunyi untuk pengguna keyboard: langsung lompat ke konten */}
            <a 
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4
            focus:top-4 focus:z-20 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2
            focus:shadow dark:focus:bg-zinc-900"
            >
                Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex flex-1 flex-col">
                {children}
            </main>
            <Footer />
        </>
    );
}