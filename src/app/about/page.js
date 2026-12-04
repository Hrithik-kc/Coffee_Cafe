import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "About Us — ROAST & STEAM | The Big Cup Story",
  description:
    "Crafting the Perfect Cup, From Seed to Soul. Discover the Madikeri estate roots and small-batch roasting philosophy behind Big Cup Cafe & Roastery.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0C0F14] text-slate-100">
      <Navbar solidGlass />

      <main className="flex-1">
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}
