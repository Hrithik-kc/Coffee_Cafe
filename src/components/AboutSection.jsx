import Image from "next/image";
import Link from "next/link";

const SOURCING_PILLARS = [
  {
    title: "Single-Origin Focus",
    description:
      "We highlight pure, unblended regional flavors—from bright Ethiopian florals to rich Karnataka Arabica.",
  },
  {
    title: "Fair & Direct Trade",
    description:
      "We partner directly with sustainable farms, paying above fair-trade premiums to respect and reward our growers.",
  },
  {
    title: "Artisanal Teas",
    description:
      "We curate whole-leaf teas, organic botanicals, and matcha from master cultivators who honor ancient, earth-friendly traditions.",
  },
];

/**
 * Full-width panoramic Hero + "The Big Cup Story" + "Uncompromising Quality, Ethically Sourced."
 * styled to match the Menu page background (#0C0F14) with golden-amber
 * (#F3C68F / #C4A47C) Merriweather serif headings and readable slate-beige copy.
 */
export default function AboutSection() {
  return (
    <div className="w-full bg-[#0C0F14] text-slate-100">
      {/* ============================================================== */}
      {/* FULL-WIDTH PANORAMIC HERO SECTION                              */}
      {/* ============================================================== */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative flex min-h-[72vh] sm:min-h-[78vh] w-full items-center justify-center overflow-hidden bg-[#0C0F14] px-6 pt-28 pb-24 sm:px-10 lg:px-14"
      >
        {/* Background Panoramic Photo: Espresso Pour (left) & Cafe Interior (right) */}
        <div className="pointer-events-none absolute inset-0 scale-[1.04]">
          <Image
            src="/about/about-hero-panoramic.jpg"
            alt="Espresso pouring into glass beside a sunlit brick and timber café interior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[1.] contrast-[1.06]"
          />
        </div>

        {/* Moody #0C0F14 Shading & Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0C0F14]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0F14]/85 via-[#0C0F14]/45 to-[#0C0F14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 48%, rgba(12,15,20,0.58) 0%, rgba(12,15,20,0.18) 65%, rgba(12,15,20,0.9) 100%)",
          }}
        />

        {/* Centered Hero Typography */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#F3C68F]">
            ABOUT US &bull; BIG CUP CAFE &amp; ROASTERY
          </p>

          <h1
            id="about-hero-heading"
            className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.15] tracking-tight text-crema-gradient drop-shadow-[0_8px_32px_rgba(0,0,0,0.75)]"
          >
            Crafting the Perfect Cup, From Seed to Soul.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-sans text-base sm:text-lg font-light leading-relaxed text-slate-200/90 drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
            We are an independent cafe and small-batch roastery dedicated to the
            relentless pursuit of exceptional coffee and artisanal tea.
          </p>
        </div>
      </section>

      {/* ============================================================== */}
      {/* OUR STORY SECTION: SIDE-BY-SIDE EDITORIAL LAYOUT               */}
      {/* ============================================================== */}
      <section
        id="our-story"
        aria-labelledby="our-story-heading"
        className="relative w-full bg-[#0C0F14] px-6 sm:px-10 lg:px-14 pt-12 pb-20 sm:pt-16 sm:pb-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Borderless Square Rustic Window Seat Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#10141A] shadow-[0_24px_60px_rgba(4,6,10,0.65)]">
                <Image
                  src="/about/big-cup-story.jpg"
                  alt="Warm rustic cafe window seat with two steaming ceramic mugs, open journal, and hanging plants"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_50px_rgba(12,15,20,0.5)]"
                />
              </div>
            </div>

            {/* Right Column: "The Big Cup Story" Narrative */}
            <div className="lg:col-span-7 flex flex-col">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F3C68F]/85">
                OUR STORY
              </span>

              <h2
                id="our-story-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.18] tracking-tight text-[#F3C68F]"
              >
                The Big Cup Story
              </h2>

              <div className="mt-4 h-px w-16 bg-[#F3C68F]/45" />

              <div className="mt-7 space-y-6 font-sans text-[0.98rem] sm:text-base leading-[1.85] text-slate-300/90">
                <p>
                  It started with a simple realization: coffee is more than just
                  a morning ritual; it is a storyteller.
                </p>

                <p>
                  Nestled in the lush, mist-draped hills of Madikeri, our
                  journey began with a deep reverence for the local estates that
                  have cultivated world-class coffee for generations. What
                  started as a passion project&mdash;exploring the estates,
                  understanding the soil, and experimenting with small tabletop
                  roasters&mdash;quickly grew into a lifelong obsession.
                </p>

                <p>
                  We opened our doors to create a sanctuary where the rich
                  heritage of Indian coffee meets modern, precision brewing.
                  Today, we are proud to serve a community of purists, casual
                  drinkers, and everyone in between, bringing the world&rsquo;s
                  finest beans and tea leaves right to your cup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* ETHICAL SOURCING SECTION: 12-COLUMN GRID                       */}
      {/* ============================================================== */}
      <section
        id="ethical-sourcing"
        aria-labelledby="ethical-sourcing-heading"
        className="relative w-full bg-[#0C0F14] px-6 sm:px-10 lg:px-14 pt-12 pb-24 sm:pt-16 sm:pb-28"
      >
        <div className="mx-auto max-w-6xl">
          {/* Top Headline */}
          <div className="mb-12 sm:mb-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F3C68F]/85">
              DIRECT TRADE &amp; SUSTAINABILITY
            </span>
            <h2
              id="ethical-sourcing-heading"
              className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.16] tracking-tight text-crema-gradient"
            >
              Uncompromising Quality, Ethically Sourced.
            </h2>
          </div>

          {/* 12-Column Side-by-Side Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Side (6 columns): Intro + 3 Sourcing Pillars */}
            <div className="lg:col-span-6 flex flex-col">
              <p className="font-sans text-[0.98rem] sm:text-base leading-[1.85] text-slate-300/88">
                Great coffee cannot be made; it must be grown. We believe in
                complete transparency and sustainability, which is why we source
                our beans and loose-leaf teas through direct-trade
                relationships.
              </p>

              <div className="mt-9 space-y-7">
                {SOURCING_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="relative pl-5 border-l border-[#c4a47c]/40"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[4.5px] top-2 h-2 w-2 rounded-full bg-[#c4a47c] shadow-[0_0_10px_rgba(196,164,124,0.7)]"
                    />
                    <h3 className="font-display text-xl sm:text-[1.35rem] tracking-tight text-[#c4a47c]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm sm:text-[0.95rem] leading-relaxed text-slate-300/80">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side (6 columns): Asymmetrical Masonry Collage */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] sm:aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#10141A] shadow-[0_26px_65px_rgba(4,6,10,0.72)]">
                <Image
                  src="/about/ethical-sourcing-collage.jpg"
                  alt="Asymmetrical collage of unroasted pale green coffee beans, roasted brown beans, dried loose-leaf teas, and organic botanicals"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center scale-[1.03]"
                />
                {/* Soft edge shadow + corner vignette hiding bottom-right mark naturally */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 96% 94%, rgba(12,15,20,0.88) 0%, rgba(12,15,20,0.45) 10%, rgba(12,15,20,0) 24%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_45px_rgba(12,15,20,0.45)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* FULL-WIDTH PANORAMIC CTA BANNER: TASTE THE DIFFERENCE          */}
      {/* ============================================================== */}
      <section
        aria-labelledby="about-cta-heading"
        className="relative flex min-h-[380px] sm:min-h-[430px] w-full items-center justify-center overflow-hidden bg-[#0C0F14] px-6 py-20 sm:px-10 lg:px-14"
      >
        {/* Deeply Dimmed Low-Brightness Panoramic Cafe Mural Backdrop */}
        <div className="pointer-events-none absolute inset-0 scale-[1.03]">
          <Image
            src="/about/taste-difference-banner.jpg"
            alt="Dimmed atmospheric cafe wall graphics and rustic restaurant dining tables"
            fill
            sizes="100vw"
            className="object-cover object-center brightness-[1.2] contrast-[1.08]"
          />
        </div>

        {/* Heavy Black/Dark-Umber Overlay & Seamless Top/Bottom Edge Blending */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#080A0D]/62"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0F14] via-transparent to-[#090B0F]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 65% at 50% 50%, rgba(8,10,13,0.45) 0%, rgba(12,15,20,0.88) 100%)",
          }}
        />

        {/* Centered Typography & Dual Minimalist Amber-Accented Buttons */}
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2
            id="about-cta-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] tracking-tight text-[#F3C68F] drop-shadow-[0_8px_28px_rgba(0,0,0,0.8)]"
          >
            Taste the Difference.
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-sans text-sm sm:text-base font-light leading-relaxed text-[#F5EFE6]/90 drop-shadow-[0_4px_14px_rgba(0,0,0,0.8)]">
            Explore our carefully curated menu of single-origin coffees, organic
            teas, and house-made pastries.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/menu"
              className="inline-flex min-w-[140px] items-center justify-center rounded-full border border-[#F3C68F]/75 bg-[#F3C68F]/14 px-8 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#F3C68F] backdrop-blur-md transition-all duration-300 hover:bg-[#F3C68F] hover:text-[#0C0F14] hover:shadow-[0_8px_28px_rgba(243,198,143,0.35)] active:scale-[0.98]"
            >
              Menu
            </Link>

            <Link
              href="/"
              className="inline-flex min-w-[140px] items-center justify-center rounded-full border border-[#c4a47c]/45 bg-[#0C0F14]/55 px-8 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#F5EFE6] backdrop-blur-md transition-all duration-300 hover:border-[#F3C68F] hover:text-[#F3C68F] active:scale-[0.98]"
            >
              Overview
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
