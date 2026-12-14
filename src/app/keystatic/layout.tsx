// Layout dashboard konten Keystatic: tanpa Navbar/Footer website
import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

// Dashboard tidak boleh muncul di hasil pencarian Google
export const metadata: Metadata = {
    title: "Content dashboard",
    robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
    return <KeystaticApp />;
}