"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GALLERY_ITEMS } from "@/data/galleryItems";

function GalleryTile({ item, index, onSelect }) {
  const tileRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = tileRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const staggerMs = (index % 4) * 85;

  return (
    <div
      ref={tileRef}
      style={{
        transitionDelay: revealed ? `${staggerMs}ms` : "0ms",
      }}
      className={`${item.gridClass} transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`View photograph: ${item.caption}`}
        className="group relative block h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#10141A] shadow-[0_18px_45px_rgba(4,6,10,0.55)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F3C68F]/45 hover:shadow-[0_28px_65px_rgba(4,6,10,0.85),0_0_28px_rgba(243,198,143,0.12)] focus:outline-none cursor-pointer"
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
          className="object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:brightness-105"
        />

        {/* Subtle natural low-key edge vignette (keeps photos pure with zero resting overlays) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0E]/55 via-transparent to-[#080A0E]/15 opacity-70 transition-opacity duration-500 group-hover:opacity-45"
        />

        {/* Faint hover-only corner highlight & ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-[#F3C68F]/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 right-3.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#0C0F14]/70 text-[11px] text-[#F3C68F] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
        >
          &#x2197;
        </span>
      </button>
    </div>
  );
}

/**
 * Dynamic asymmetric variable-width Masonry / collage gallery showcasing
 * candid ROAST & STEAM cafe photography on a dark umber-charcoal surface.
 */
export default function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx]);

  const activeItem =
    selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] ?? null : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative w-full bg-[#0C0F14] text-slate-100"
    >
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        {/* Clean Minimalist GALLERY Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-6">
          <h2
            id="gallery-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.22em] text-white uppercase"
          >
            GALLERY
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F3C68F]/80">
            SPACES &bull; LIGHT &bull; QUIET RITUALS
          </p>
        </div>

        {/* Asymmetric Variable-Width Masonry Collage Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[225px] lg:auto-rows-[245px] gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <GalleryTile
              key={item.id}
              item={item}
              index={idx}
              onSelect={setSelectedIdx}
            />
          ))}
        </div>
      </div>

      {/* Minimalist Fullscreen Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0C0F14] shadow-2xl">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between gap-4 px-1">
              <span className="font-mono text-xs tracking-[0.14em] text-[#F3C68F]">
                0{selectedIdx + 1} / 0{GALLERY_ITEMS.length} &mdash;{" "}
                <span className="text-white/85">{activeItem.caption}</span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
                >
                  &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Close lightbox"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
                >
                  &#10005;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
