import Image from "next/image";

const CONTACT_CHANNELS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    external: true,
    ariaLabel: "Connect with us on Facebook",
    image: "/social/facebook.png",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919845042190",
    external: true,
    ariaLabel: "Message us on WhatsApp",
    image: "/social/whatsapp.png",
    sizeClass: "h-[72px] w-[72px] sm:h-[88px] sm:w-[88px]",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    external: true,
    ariaLabel: "Follow us on Instagram",
    image: "/social/instagram.png",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },
  {
    name: "Email",
    href: "mailto:hello@roastandsteam.in",
    external: false,
    ariaLabel: "Send us an Email",
    image: "/social/gmail.png",
    sizeClass: "h-14 w-[76px] sm:h-[68px] sm:w-[92px]",
  },
];

/**
 * Minimalist "Get In Touch With Us" contact section positioned just above the
 * footer, featuring the full-color Facebook, WhatsApp, Instagram, and Gmail logos.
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

        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              {...(channel.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              aria-label={channel.ariaLabel}
              title={channel.name}
              className="group relative flex items-center justify-center p-2 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 active:scale-95"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#F3C68F]/0 blur-xl transition-all duration-300 group-hover:bg-[#F3C68F]/25"
              />
              <div className={`relative ${channel.sizeClass}`}>
                <Image
                  src={channel.image}
                  alt={channel.name}
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
