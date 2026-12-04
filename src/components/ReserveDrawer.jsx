"use client";

import { useEffect, useState } from "react";

const RESERVE_CATALOG = {
  roasts: [
    {
      id: "ethiopia-guji",
      code: "LOT 01 • ETHIOPIA GUJI",
      name: "Highland Honey Reserve",
      notes: "Bergamot blossom, toasted cacao nib, caramelized peach",
      roast: "Light-Medium • Washed",
      weight: "250g Kraft Valve Pouch",
      price: "$28",
    },
    {
      id: "colombia-huila",
      code: "LOT 02 • COLOMBIA HUILA",
      name: "Velvet Crema Espresso",
      notes: "Dark ganache, brown butter, velvety hazelnut crema",
      roast: "Medium • Natural Anaerobic",
      weight: "250g Kraft Valve Pouch",
      price: "$32",
    },
    {
      id: "panama-boquete",
      code: "LOT 03 • PANAMA BOQUETE",
      name: "Cloud Forest Geisha",
      notes: "Jasmine mist, golden honey, crisp mandarin finish",
      roast: "Precision Light • Micro-Lot",
      weight: "200g Bamboo Glass Vault",
      price: "$54",
    },
  ],
  gear: [
    {
      id: "walnut-tamper",
      code: "TOOL 01 • 58.5MM PRECISION",
      name: "Turned Walnut Calibration Tamper",
      notes: "CNC-machined 304 stainless flat base with oiled American walnut grip",
      roast: "15 kgf Calibrated Spring",
      weight: "410g Balanced Mass",
      price: "$96",
    },
    {
      id: "borosilicate-mug",
      code: "TOOL 02 • THERMAL GLASS",
      name: "Double-Walled Borosilicate Cup",
      notes: "Hand-blown suspended inner chamber engineered for heat & crema clarity",
      roast: "220ml Latte / 90ml Espresso",
      weight: "Thermal Shock Rated",
      price: "$38",
    },
    {
      id: "bamboo-vault",
      code: "TOOL 03 • AROMA SEAL",
      name: "Bamboo-Lid Borosilicate Bean Vault",
      notes: "Silicone-gasketed airtight storage jar preserving volatile aromatics",
      roast: "UV-Neutral Clear Vessel",
      weight: "350g Whole Bean Capacity",
      price: "$44",
    },
  ],
};

/**
 * Luxury slide-over drawer displaying small-batch roasts and precision barista gear
 * triggered from the navbar CTA or the final Reserve scroll beat.
 */
export default function ReserveDrawer({
  open,
  tab = "roasts",
  onTabChange,
  onClose,
}) {
  const [reservedId, setReservedId] = useState(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const items = RESERVE_CATALOG[tab] ?? RESERVE_CATALOG.roasts;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/65 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-label="Roast and Steam Reserve Collection"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#110D0B]/95 backdrop-blur-2xl text-[#F5EFE6] shadow-[-24px_0_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 px-6 py-6 sm:px-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#F3C68F] uppercase">
              ROAST &amp; STEAM • RESERVE
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
              Small-Batch &amp; Atelier Gear
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Reserve drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
          >
            &#10005;
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 border-b border-white/10 px-6 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => onTabChange?.("roasts")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all cursor-pointer ${
              tab === "roasts"
                ? "bg-gradient-to-r from-[#F9DFB8] to-[#E2A96B] text-[#17110B] font-semibold"
                : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            Specialty Roasts
          </button>
          <button
            type="button"
            onClick={() => onTabChange?.("gear")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all cursor-pointer ${
              tab === "gear"
                ? "bg-gradient-to-r from-[#F9DFB8] to-[#E2A96B] text-[#17110B] font-semibold"
                : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            Brewing Gear
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 sm:px-8">
          {items.map((item) => {
            const isReserved = reservedId === item.id;
            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#F3C68F]/40 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#F3C68F]/90">
                    {item.code}
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#F8F3EC]">
                    {item.price}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#D8CFC3]">
                  {item.notes}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                  <div className="font-mono text-[11px] text-white/55">
                    {item.roast} &bull; {item.weight}
                  </div>
                  <button
                    type="button"
                    onClick={() => setReservedId(item.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isReserved
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                        : "bg-white/10 text-[#F9DFB8] hover:bg-[#F3C68F] hover:text-[#17110B]"
                    }`}
                  >
                    {isReserved ? "Added to Allocation ✓" : "Reserve Lot"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="border-t border-white/10 px-6 py-4 sm:px-8 flex items-center justify-between text-xs text-white/50">
          <span className="font-mono tracking-wider">ROASTED TO ORDER EVERY TUESDAY</span>
          <span className="text-[#F3C68F]">COMPLIMENTARY SHIPPING</span>
        </div>
      </div>
    </div>
  );
}
