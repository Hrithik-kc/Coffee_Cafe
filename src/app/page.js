import ContactUsSection from "@/components/ContactUsSection";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import VisitUs from "@/components/location/VisitUs";
import MenuSection from "@/components/MenuSection";
import RoastSteamScrollytelling from "@/components/RoastSteamScrollytelling";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#0C0F14] text-slate-100">
      <RoastSteamScrollytelling />

      {/* Seamless horizon blend from scrollytelling cream tabletop (#DDD5C9) into deep umber-blue (#0C0F14) */}
      <div
        aria-hidden="true"
        className="h-24 sm:h-32 w-full bg-gradient-to-b from-[#DDD5C9] via-[#1C1A1D] to-[#0C0F14]"
      />

      <MenuSection />

      <GallerySection />

      <VisitUs />

      <ContactUsSection />

      <Footer />
    </main>
  );
}
