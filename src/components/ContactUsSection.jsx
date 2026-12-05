const CONTACT_CHANNELS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    external: true,
    ariaLabel: "Connect with us on Facebook",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-20 w-24"
        aria-hidden="true"
      >
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919845042190",
    external: true,
    ariaLabel: "Message us on WhatsApp",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.06c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.62-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.13.07.72-.17 1.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    external: true,
    ariaLabel: "Follow us on Instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:hello@roastandsteam.in",
    external: false,
    ariaLabel: "Send us an Email",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M4 6.5 12 13l8-6.5" />
      </svg>
    ),
  },
];

/**
 * Minimalist "Get In Touch With Us" contact section positioned just above the
 * footer, blending seamlessly from #0C0F14 into #090B0F.
 */
export default function ContactUsSection() {
  return (
    <section
      id="contact-us"
      aria-labelledby="contact-us-heading"
      className="relative w-full bg-gradient-to-b from-[#0C0F14] via-[#0C0F14] to-[#090B0F] px-6 py-20 sm:py-24 sm:px-10 lg:px-14"
    >
      {/* Subtle warm radial glow behind the centered contact block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_50%_52%,rgba(243,198,143,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <h2
          id="contact-us-heading"
          className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-[#F3C68F] drop-shadow-[0_4px_24px_rgba(243,198,143,0.28)]"
        >
          Get In Touch With Us
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              {...(channel.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              aria-label={channel.ariaLabel}
              title={channel.name}
              className="group relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-[#F3C68F]/28 bg-[#10141A]/85 text-[#F3C68F] shadow-[0_0_24px_rgba(243,198,143,0.14),0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-110 hover:border-[#F3C68F] hover:bg-[#F3C68F] hover:text-[#0C0F14] hover:shadow-[0_0_34px_rgba(243,198,143,0.45)] active:scale-95"
            >
              {channel.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
