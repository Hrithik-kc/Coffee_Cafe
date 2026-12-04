import Link from "next/link";
import CupLogo from "./CupLogo";

const FOOTER_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Origin", href: "/#origin" },
  { label: "Extraction", href: "/#extraction" },
  { label: "Craft", href: "/#craft" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Reserve", href: "/#reserve" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#090B0F] text-[#F5EFE6]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left: Cup Logo + Brand Name */}
          <Link
            href="/"
            className="group inline-flex items-center gap-3.5 self-start focus:outline-none"
          >
            <div className="transition-transform duration-300 group-hover:scale-105">
              <CupLogo className="h-12 w-12" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-base font-semibold tracking-[0.22em] text-white uppercase">
                ROAST &amp; STEAM
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#F3C68F]/80 uppercase">
                Specialty Roastery
              </span>
            </div>
          </Link>

          {/* Right Main Block: Headline, Nav + Socials, Divider, Contact Info */}
          <div className="flex-1 max-w-4xl">
            <h2 className="text-xl sm:text-2xl lg:text-[1.7rem] font-semibold tracking-tight text-white">
              Precision-roasted specialty coffee, brewed for quiet daily rituals.
            </h2>

            {/* Middle Row: Nav Links (left) + Social Icons (right) */}
            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm font-medium text-white/65 transition-colors duration-200 hover:text-[#F3C68F]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3" aria-label="Social Media">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ROAST & STEAM on ${social.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F3C68F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F3C68F]/50 hover:bg-[#F3C68F] hover:text-[#14100D]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Hairline Divider */}
            <div className="my-6 h-px w-full bg-white/12" />

            {/* Bottom Contact Row */}
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between text-xs sm:text-sm text-white/70">
              <a
                href="tel:+919845042190"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 text-[#F3C68F]"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                </svg>
                <span className="font-mono text-xs">+91 98450 42190</span>
              </a>

              <a
                href="mailto:hello@roastandsteam.in"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 text-[#F3C68F]"
                  aria-hidden="true"
                >
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                </svg>
                <span>hello@roastandsteam.in</span>
              </a>

              <a
                href="https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 text-[#F3C68F]"
                  aria-hidden="true"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
                <span>100 Feet Rd, Indiranagar, Bengaluru</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 ROAST &amp; STEAM. All rights reserved.</p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase">
            93&deg;C &bull; 9 BAR &bull; SMALL-BATCH ROASTERY
          </p>
        </div>
      </div>
    </footer>
  );
}
