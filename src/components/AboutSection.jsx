import Image from "next/image";

/**
 * Full-width panoramic Hero + side-by-side "The Big Cup Story" section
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
            className="object-cover object-center brightness-[1.0] contrast-[1.6]"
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
        className="relative w-full bg-[#0C0F14] px-6 sm:px-10 lg:px-14 pt-12 pb-24 sm:pt-16 sm:pb-28"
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
                {/* Subtle dark edge feathering */}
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

      {/* Seamless blend from #0C0F14 into Footer (#090B0F) */}
      <div
        aria-hidden="true"
        className="h-14 w-full bg-gradient-to-b from-[#0C0F14] to-[#090B0F]"
      />
    </div>
  );
}
