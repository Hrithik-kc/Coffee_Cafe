import Link from "next/link";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Gallery — ROAST & STEAM Specialty Café & Roastery",
  description:
    "Explore the warm twilight interiors, sunlit tables, and artisanal coffee rituals inside ROAST & STEAM.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0C0F14] text-slate-100">
      <Navbar solidGlass />

      <main className="flex-1 pt-24 sm:pt-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300/75 transition-colors hover:text-[#F3C68F]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Overview</span>
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3C68F]/90">
              ROAST &amp; STEAM &bull; ATELIER SPACES
            </span>
          </div>
        </div>

        <GallerySection />
      </main>

      <Footer />
    </div>
  );
}
