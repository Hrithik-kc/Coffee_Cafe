"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CupLogo from "./CupLogo";
import ReserveDrawer from "./ReserveDrawer";

const NAV_ITEMS = [
  { label: "Overview", href: "/", targetProgress: 0 },
  { label: "Origin", href: "/#origin", targetProgress: 0.05, beatIndex: 0 },
  { label: "Extraction", href: "/#extraction", targetProgress: 0.26, beatIndex: 1 },
  { label: "Craft", href: "/#craft", targetProgress: 0.43, beatIndex: 2 },
  { label: "Menu", href: "/menu", isRoute: true },
  { label: "Gallery", href: "/gallery", isRoute: true },
  { label: "About Us", href: "/about", isRoute: true },
  { label: "Reserve", href: "/#reserve", targetProgress: 0.92, beatIndex: 4 },
];

/**
 * Ultra-minimal Apple-inspired fixed navigation bar shared across Overview (/),
 * Menu (/menu), Gallery (/gallery), and About Us (/about) routes.
 */
export default function Navbar({
  activeBeat = 0,
  onNavigateBeat,
  onOpenReserve,
  solidGlass = false,
}) {
  const pathname = usePathname();
  const isSubPage =
    pathname === "/menu" || pathname === "/gallery" || pathname === "/about";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localReserveOpen, setLocalReserveOpen] = useState(false);
  const [localReserveTab, setLocalReserveTab] = useState("roasts");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenReserve = () => {
    setMobileOpen(false);
    if (onOpenReserve) {
      onOpenReserve("roasts");
      return;
    }
    setLocalReserveOpen(true);
  };

  const handleChapterClick = (e, item) => {
    setMobileOpen(false);
    if (!isSubPage && typeof item.targetProgress === "number" && onNavigateBeat) {
      e.preventDefault();
      onNavigateBeat(item.targetProgress);
    }
  };

  const useDarkGlass = solidGlass || scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
          solidGlass
            ? "bg-[#090B0F]/84 backdrop-blur-xl backdrop-saturate-150 border-b border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : useDarkGlass
            ? "bg-[#0B0908]/82 backdrop-blur-xl backdrop-saturate-150 border-b border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#0B0908]/70 via-[#0B0908]/25 to-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          {/* Left: Cup Logo + Wordmark -> Overview (/) */}
          <Link
            href="/"
            onClick={(e) => {
              setMobileOpen(false);
              if (!isSubPage && onNavigateBeat) {
                e.preventDefault();
                onNavigateBeat(0);
              }
            }}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <CupLogo className="h-8 w-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_2px_10px_rgba(243,198,143,0.35)]" />
            <span className="font-sans text-[13px] font-semibold tracking-[0.26em] text-[#F8F3EC] uppercase">
              ROAST &amp; STEAM
            </span>
          </Link>

          {/* Center: Editorial chapter & route links */}
          <ul className="hidden md:flex items-center gap-1 rounded-full px-2 py-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.isRoute
                ? pathname === item.href
                : !isSubPage &&
                  (item.label === "Overview"
                    ? activeBeat === 0 && !scrolled
                    : activeBeat === item.beatIndex);

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleChapterClick(e, item)}
                    className={`relative inline-block px-3.5 py-1.5 text-[12px] font-medium tracking-[0.06em] transition-colors duration-300 rounded-full ${
                      isActive
                        ? "text-[#F3C68F]"
                        : "text-[#EAE2D6]/75 hover:text-[#FFF8EE]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#F3C68F] to-transparent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Crema-gold pill CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleOpenReserve}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F9DFB8] via-[#F3C68F] to-[#D99B58] px-4 py-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#17110B] shadow-[0_4px_20px_rgba(243,198,143,0.28)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_6px_26px_rgba(243,198,143,0.45)] active:scale-[0.98] cursor-pointer"
            >
              <span>Order Reserve</span>
              <span aria-hidden="true" className="text-[11px] leading-none">
                &rarr;
              </span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5EFE6] transition-colors hover:bg-white/10 cursor-pointer"
            >
              <span className="sr-only">Menu</span>
              <div className="flex flex-col gap-1.5 w-4">
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0B0908]/95 backdrop-blur-2xl px-6 py-5 space-y-2">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = item.isRoute
                ? pathname === item.href
                : !isSubPage && activeBeat === item.beatIndex;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleChapterClick(e, item)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/[0.07] text-[#F3C68F]"
                      : "text-[#EAE2D6]/80 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] tracking-widest text-white/40">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleOpenReserve}
                className="w-full rounded-full bg-gradient-to-r from-[#F9DFB8] via-[#F3C68F] to-[#D99B58] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#17110B] uppercase cursor-pointer"
              >
                Order Reserve
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Standalone Reserve Drawer fallback when Navbar is rendered on /menu */}
      {!onOpenReserve && (
        <ReserveDrawer
          open={localReserveOpen}
          tab={localReserveTab}
          onTabChange={setLocalReserveTab}
          onClose={() => setLocalReserveOpen(false)}
        />
      )}
    </>
  );
}
