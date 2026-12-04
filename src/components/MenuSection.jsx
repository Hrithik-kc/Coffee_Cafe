"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { MENU_ITEMS } from "@/data/menuItems";

const FILTER_TABS = [
  { id: "all", label: "All", count: MENU_ITEMS.length },
  {
    id: "coffee",
    label: "Coffee",
    count: MENU_ITEMS.filter((item) => item.category === "coffee").length,
  },
  {
    id: "tea",
    label: "Tea",
    count: MENU_ITEMS.filter((item) => item.category === "tea").length,
  },
];

/**
 * Individual vertical dark-fade menu card with:
 * - Zoomed-out upper-frame photography (preserving full cup/vessel silhouette)
 * - IntersectionObserver staggered scroll reveal
 * - Hardware-accelerated 3D perspective tilt (rotateX / rotateY) on hover
 * - Pointer-tracked 3D specular glare highlight & multi-plane Z-depth
 */
function MenuCard({ item, index, qtyInCart, onAddToCart, parallaxOffset = 0 }) {
  const revealRef = useRef(null);
  const tiltRef = useRef(null);
  const glareRef = useRef(null);
  const rafRef = useRef(0);

  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = revealRef.current;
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
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const card = tiltRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 14;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      card.style.transition =
        "transform 120ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease";
      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -10px, 14px) scale3d(1.02, 1.02, 1.02)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = "1";
        glareRef.current.style.background = `radial-gradient(circle at ${(
          px * 100
        ).toFixed(1)}% ${(py * 100).toFixed(
          1
        )}%, rgba(243, 198, 143, 0.22) 0%, rgba(186, 214, 255, 0.1) 30%, rgba(255, 255, 255, 0) 62%)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    const card = tiltRef.current;
    if (card) {
      card.style.transition =
        "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease, border-color 500ms ease";
      card.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale3d(1, 1, 1)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  const staggerMs = (index % 3) * 95;

  return (
    <div
      ref={revealRef}
      style={{
        transitionDelay: revealed ? `${staggerMs}ms` : "0ms",
        transform: revealed
          ? `translate3d(0, ${parallaxOffset.toFixed(1)}px, 0) scale(1)`
          : "translate3d(0, 34px, 0) scale(0.97)",
      }}
      className={`[perspective:1100px] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        revealed ? "opacity-100" : "opacity-0"
      }`}
    >
      <article
        ref={tiltRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4.1] rounded-[28px] overflow-hidden bg-[#10141A] border border-amber-100/12 shadow-[0_24px_55px_rgba(4,6,10,0.72),0_4px_14px_rgba(4,6,10,0.45)] group flex flex-col justify-end will-change-transform hover:border-[#F3C68F]/50 hover:shadow-[0_38px_85px_rgba(4,6,10,0.88),0_0_36px_rgba(243,198,143,0.15)]"
      >
        {/* Subtle 3D rim thickness highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10 z-20"
        />

        {/* Upper-Zone Zoomed-Out Photography (60% height preserves horizontal composition) */}
        <div
          style={{ transform: "translateZ(-10px)" }}
          className="absolute inset-x-0 top-0 h-[60%] overflow-hidden bg-[#0D1016]"
        >
          <Image
            src={item.image}
            alt={`${item.name} — ${item.description}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:brightness-110"
          />

          {/* Feather lower edge of photo seamlessly into card body */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10141A] via-[#10141A]/75 to-transparent"
          />
        </div>

        {/* Dynamic 3D Specular Glare Tracking Pointer */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 mix-blend-screen"
        />

        {/* Subtle Hover Sheen Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        />

        {/* Smooth Multi-Stop Deep Umber-Blue Bottom Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1016] via-[#10141A]/95 via-46% to-transparent"
        />

        {/* Card Content Stack — Elevated in 3D Z-Space */}
        <div
          style={{ transform: "translateZ(30px)" }}
          className="p-6 pt-12 relative z-20 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <h3 className="text-2xl font-semibold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {item.name}
          </h3>

          <p className="mt-2 text-sm text-slate-300/90 leading-relaxed line-clamp-4">
            {item.description}
          </p>

          {/* Price in INR (No Pill Box) + Single Frosted Highlight Pill */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="font-mono text-lg font-semibold tracking-tight text-[#F3C68F]">
              {item.cost}
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/12 text-xs font-medium text-slate-100 transition-colors duration-300 group-hover:border-[#F3C68F]/40 group-hover:bg-white/16">
              {item.tag}
            </span>
          </div>

          {/* Full-Width Pill Add-to-Cart Button — Forwardmost 3D Layer */}
          <button
            type="button"
            onClick={() => onAddToCart(item)}
            style={{ transform: "translateZ(12px)" }}
            className="group/btn mt-4 flex w-full items-center justify-center gap-2 py-3.5 rounded-full bg-[#F7F3EC] text-[#0D1016] text-sm font-semibold tracking-tight hover:bg-[#F3C68F] hover:shadow-[0_10px_28px_rgba(243,198,143,0.4)] active:scale-[0.97] transition-all duration-300 cursor-pointer shadow-md"
          >
            <span>
              {qtyInCart > 0 ? `Add to cart (${qtyInCart})` : "Add to cart"}
            </span>
            <span
              aria-hidden="true"
              className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1"
            >
              +
            </span>
          </button>
        </div>
      </article>
    </div>
  );
}

/**
 * Reusable 10-card vertical Coffee & Tea Menu component on deep dark blue (#091224)
 * with zoomed-out card photography, interactive 3D tilt, scroll reveals, INR pricing, and cart.
 */
export default function MenuSection({ showFilters = true }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [headerVisible, setHeaderVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [toastItem, setToastItem] = useState(null);
  const [scrollShift, setScrollShift] = useState(0);

  // Header scroll reveal
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle GPU scroll parallax across desktop 3-column grid
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (window.innerWidth < 1024) {
        setScrollShift(0);
        return;
      }
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centerOffset = (rect.top + rect.height * 0.35 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, centerOffset));
      setScrollShift(clamped * 12);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const visibleItems = useMemo(() => {
    if (!showFilters || activeCategory === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory, showFilters]);

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((entry) => entry.id === Number(id));
        return item ? { ...item, qty } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const totalItems = cartEntries.reduce((acc, entry) => acc + entry.qty, 0);
  const totalInr = cartEntries.reduce(
    (acc, entry) => acc + entry.priceValue * entry.qty,
    0
  );

  const handleAddToCart = (item) => {
    setOrderConfirmed(false);
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
    setToastItem(item);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastItem(null);
    }, 2600);
  };

  const adjustQty = (id, delta) => {
    setOrderConfirmed(false);
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: next };
    });
  };

  return (
    <section
      ref={sectionRef}
      id="bar-menu"
      aria-labelledby="menu-heading"
      className="relative w-full bg-[#0C0F14] text-slate-100 overflow-hidden"
    >
      {/* Subtle atmospheric smoky umber-blue sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(65%_55%_at_50%_0%,rgba(68,78,96,0.14),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-20 pb-14 sm:pt-28 sm:pb-20">
        {/* Scroll-Animated Editorial Section Header */}
        <div
          ref={headerRef}
          className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F3C68F]">
              TODAY AT THE BAR
            </p>
            <h2
              id="menu-heading"
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.02em] leading-[1.08] text-white"
            >
              Pick your{" "}
              <span className="text-crema-gradient">signature cup.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-slate-300/80">
            Every pour is crafted to order with our house espresso blend,
            rotating single-origin lots, and ceremonial loose-leaf teas.
          </p>
        </div>

        {/* Minimal Dark Blue Frosted Filter Pills */}
        {showFilters && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter menu items"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer hover:scale-[1.03] active:scale-[0.97] ${
                      isSelected
                        ? "bg-[#F7F3EC] text-[#0C0F14] font-semibold shadow-sm"
                        : "bg-white/[0.06] backdrop-blur-md border border-white/12 text-slate-300 hover:bg-white/[0.12] hover:text-white"
                    }`}
                  >
                    {tab.label}{" "}
                    <span
                      className={`ml-1 font-mono text-[10px] ${
                        isSelected ? "text-[#0C0F14]/70" : "text-[#F3C68F]"
                      }`}
                    >
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              93°C &bull; SMALL-BATCH BAR MENU
            </span>
          </div>
        )}

        {/* 10-Card Responsive 3-Column 3D Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item, idx) => {
            const col = idx % 3;
            const colParallax =
              col === 1 ? -scrollShift : col === 2 ? scrollShift * 0.5 : 0;

            return (
              <MenuCard
                key={item.id}
                item={item}
                index={idx}
                qtyInCart={cart[item.id] || 0}
                onAddToCart={handleAddToCart}
                parallaxOffset={colParallax}
              />
            );
          })}
        </div>
      </div>

      {/* Floating Cart Bar Pill */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
          {toastItem && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2.5 rounded-full border border-amber-100/15 bg-[#10141A]/95 px-4 py-2 text-[11px] text-slate-100 shadow-lg backdrop-blur-xl animate-pulse"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3C68F]" />
              <span>
                Added <strong>{toastItem.name}</strong> to cart
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-3 rounded-full border border-[#F3C68F]/40 bg-[#10141A]/95 px-5 py-3 text-xs font-medium text-white shadow-[0_18px_45px_rgba(4,6,10,0.68)] backdrop-blur-xl transition-all duration-300 hover:scale-[1.04] hover:border-[#F3C68F] cursor-pointer"
          >
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F3C68F] px-1.5 font-mono text-[10px] font-bold text-[#0C0F14]">
              {totalItems}
            </span>
            <span>
              View Cart &bull;{" "}
              <span className="font-mono font-semibold text-[#F3C68F]">
                ₹{totalInr}
              </span>
            </span>
            <span aria-hidden="true" className="text-[#F3C68F]">
              &rarr;
            </span>
          </button>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[75] flex justify-end bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Roast and Steam Cart"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0D1016]/96 backdrop-blur-2xl text-white shadow-[-24px_0_80px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3C68F]">
                  ROAST &amp; STEAM &bull; BAR CART
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                  Your Selection
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                &#10005;
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cartEntries.length === 0 ? (
                <p className="text-sm text-slate-300/70">Your cart is empty.</p>
              ) : (
                cartEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-white truncate">
                        {entry.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#F3C68F]">
                        {entry.cost} &times; {entry.qty}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => adjustQty(entry.id, -1)}
                        aria-label={`Remove one ${entry.name}`}
                        className="h-7 w-7 rounded-full border border-white/20 text-sm text-white hover:bg-white/10 cursor-pointer"
                      >
                        &minus;
                      </button>
                      <span className="w-5 text-center font-mono text-xs">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(entry.id, 1)}
                        aria-label={`Add one more ${entry.name}`}
                        className="h-7 w-7 rounded-full bg-[#F7F3EC] text-sm font-semibold text-[#0C0F14] hover:bg-[#F3C68F] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartEntries.length > 0 && (
              <div className="border-t border-white/10 bg-white/[0.02] px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-300/70">
                    Total ({totalItems} {totalItems === 1 ? "cup" : "cups"})
                  </span>
                  <span className="font-mono text-xl font-semibold text-[#F3C68F]">
                    ₹{totalInr}
                  </span>
                </div>

                {orderConfirmed ? (
                  <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-xs text-emerald-200">
                    Order placed &mdash; your cups are being brewed fresh at the bar.
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOrderConfirmed(true)}
                    className="w-full rounded-full bg-[#F7F3EC] py-3.5 text-sm font-semibold text-[#0C0F14] transition-all hover:bg-[#F3C68F] active:scale-[0.98] cursor-pointer"
                  >
                    Confirm Order &bull; ₹{totalInr}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
