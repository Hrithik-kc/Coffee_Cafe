"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CupLogo from "./CupLogo";
import Navbar from "./Navbar";
import ReserveDrawer from "./ReserveDrawer";

const FIRST_FOLDER_COUNT = 129;
const SECOND_FOLDER_COUNT = 129;
const TOTAL_FRAMES = FIRST_FOLDER_COUNT + SECOND_FOLDER_COUNT;
const PRELOAD_CONCURRENCY = 16;

const CHAPTERS = [
  { id: "origin", label: "Origin", targetProgress: 0.05 },
  { id: "extraction", label: "Extraction", targetProgress: 0.26 },
  { id: "craft", label: "Craft", targetProgress: 0.43 },
  { id: "roasts", label: "Roasts", targetProgress: 0.63 },
  { id: "reserve", label: "Reserve", targetProgress: 0.92 },
];

function getFrameUrl(globalIndex) {
  if (globalIndex < FIRST_FOLDER_COUNT) {
    const num = String(globalIndex + 1).padStart(3, "0");
    return `/first_folder/ezgif-frame-${num}.jpg`;
  }
  const num = String(globalIndex - FIRST_FOLDER_COUNT + 1).padStart(3, "0");
  return `/second_folder/ezgif-frame-${num}.jpg`;
}

function isMobilePortraitViewport(vw, vh) {
  return vw < 768 && vw / Math.max(1, vh) < 1.05;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes normalized opacity [0..1] for a scroll beat with smooth fade-in
 * and fade-out ramps. Start/end beats can stay visible at the boundaries.
 */
function computeBeatEnvelope(progress, start, end, { holdStart = false, holdEnd = false } = {}) {
  const fadeInSpan = 0.045;
  const fadeOutSpan = 0.045;

  const enter = holdStart ? 1 : smoothstep(start - 0.015, start + fadeInSpan, progress);
  const exit = holdEnd ? 1 : 1 - smoothstep(end - fadeOutSpan, end + 0.015, progress);
  return clamp(Math.min(enter, exit), 0, 1);
}

/**
 * Builds an eager loading order that pulls frame 0 first, then strided
 * keyframes across both folders, then every remaining frame sequentially.
 */
function buildPriorityQueue() {
  const seen = new Set();
  const order = [];

  const push = (idx) => {
    if (!seen.has(idx) && idx >= 0 && idx < TOTAL_FRAMES) {
      seen.add(idx);
      order.push(idx);
    }
  };

  push(0);
  push(FIRST_FOLDER_COUNT);
  push(TOTAL_FRAMES - 1);

  for (let stride = 16; stride >= 4; stride /= 2) {
    for (let i = 0; i < TOTAL_FRAMES; i += stride) {
      push(i);
    }
  }
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    push(i);
  }
  return order;
}

export default function RoastSteamScrollytelling() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Refs for 60fps imperative DOM updates (avoids React re-render overhead on scroll)
  const beatRefs = useRef([]);
  const scrollCueRef = useRef(null);
  const creamHorizonRef = useRef(null);
  const bottomFeatherDarkRef = useRef(null);
  const bottomFeatherCreamRef = useRef(null);
  const progressBarRef = useRef(null);

  // Frame storage & animation state refs
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const lastDrawnIndexRef = useRef(-1);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const activeBeatRef = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveTab, setReserveTab] = useState("roasts");

  const openReserve = useCallback((tab = "roasts") => {
    setReserveTab(tab);
    setReserveOpen(true);
  }, []);

  const navigateToProgress = useCallback((targetProgress) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, container.offsetHeight - window.innerHeight);
    const targetScrollY = containerTop + scrollableDistance * clamp(targetProgress, 0, 1);
    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  }, []);

  // Draw a specific frame index onto the high-DPI canvas (full-bleed cover on desktop, zoomed-out feathered framing on mobile portrait)
  const drawFrameToCanvas = useCallback((desiredIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const frames = framesRef.current;
    let img = frames[desiredIndex];

    // Zero-flicker fallback: find closest loaded frame if desired frame is still decoding
    if (!img) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (desiredIndex - offset >= 0 && frames[desiredIndex - offset]) {
          img = frames[desiredIndex - offset];
          break;
        }
        if (desiredIndex + offset < TOTAL_FRAMES && frames[desiredIndex + offset]) {
          img = frames[desiredIndex + offset];
          break;
        }
      }
    }
    if (!img || !img.naturalWidth || !img.naturalHeight) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = canvas.width / dpr;
    const vh = canvas.height / dpr;
    if (vw <= 0 || vh <= 0) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const viewRatio = vw / vh;
    const isMobilePortrait = isMobilePortraitViewport(vw, vh);

    let drawWidth;
    let drawHeight;
    let drawX;
    let drawY;

    if (isMobilePortrait) {
      // Zoom out on narrow portrait screens so full cup, pour, and floating cards stay visible
      drawWidth = vw * 1.06;
      drawHeight = drawWidth / imgRatio;
      drawX = (vw - drawWidth) * 0.5;
      drawY = (vh - drawHeight) * 0.52;
    } else if (viewRatio > imgRatio) {
      drawWidth = vw;
      drawHeight = vw / imgRatio;
      drawX = 0;
      drawY = (vh - drawHeight) * 0.5;
    } else {
      drawHeight = vh;
      drawWidth = vh * imgRatio;
      drawX = (vw - drawWidth) * 0.5;
      drawY = 0;
    }

    ctx.clearRect(0, 0, vw, vh);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

    // Softly feather top and bottom edges on mobile portrait so the zoomed-out frame melts seamlessly into the page
    if (isMobilePortrait) {
      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      const fadeGrad = ctx.createLinearGradient(0, drawY, 0, drawY + drawHeight);
      fadeGrad.addColorStop(0, "rgba(0,0,0,0)");
      fadeGrad.addColorStop(0.12, "rgba(0,0,0,1)");
      fadeGrad.addColorStop(0.88, "rgba(0,0,0,1)");
      fadeGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fadeGrad;
      ctx.fillRect(0, drawY - 2, vw, drawHeight + 4);
      ctx.restore();
    }
  }, []);

  // Synchronize canvas dimensions with viewport & DPR
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const ctx = canvas.getContext("2d", { alpha: true });
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (lastDrawnIndexRef.current >= 0) {
        drawFrameToCanvas(lastDrawnIndexRef.current);
      } else if (framesRef.current[0]) {
        drawFrameToCanvas(0);
      }
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(document.documentElement);
    window.addEventListener("resize", resizeCanvas, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [drawFrameToCanvas]);

  // Eagerly preload all 258 frames with prioritized queue & luxury progress feedback
  useEffect(() => {
    let cancelled = false;
    const queue = buildPriorityQueue();
    let cursor = 0;
    let loaded = 0;
    let unlocked = false;

    const safetyTimer = setTimeout(() => {
      if (!cancelled && !unlocked && framesRef.current[0]) {
        unlocked = true;
        setIsReady(true);
      }
    }, 6500);

    const loadNext = () => {
      if (cancelled) return;
      const qIdx = cursor++;
      if (qIdx >= queue.length) return;

      const frameIdx = queue[qIdx];
      const img = new Image();
      img.decoding = "async";

      const handleDone = (success) => {
        if (cancelled) return;
        if (success && img.naturalWidth > 0) {
          framesRef.current[frameIdx] = img;
          if (frameIdx === 0 && lastDrawnIndexRef.current <= 0) {
            lastDrawnIndexRef.current = 0;
            drawFrameToCanvas(0);
          }
        }
        loaded += 1;
        const pct = Math.round((loaded / TOTAL_FRAMES) * 100);
        setLoadProgress(pct);

        if (loaded >= TOTAL_FRAMES && !unlocked) {
          unlocked = true;
          clearTimeout(safetyTimer);
          setTimeout(() => {
            if (!cancelled) setIsReady(true);
          }, 180);
        } else {
          loadNext();
        }
      };

      img.onload = () => handleDone(true);
      img.onerror = () => handleDone(false);
      img.src = getFrameUrl(frameIdx);
    };

    for (let w = 0; w < PRELOAD_CONCURRENCY; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
    };
  }, [drawFrameToCanvas]);

  // Scroll listener + 60fps lerped rAF animation loop
  useEffect(() => {
    let rafId = 0;

    const updateTargetFromScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const totalScrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const scrolledInside = clamp(-rect.top, 0, totalScrollable);
      targetProgressRef.current = scrolledInside / totalScrollable;
    };

    const applyVisualState = (progress) => {
      // 1. Map progress [0..1] to global frame [0..257]
      const frameIndex = clamp(
        Math.round(progress * (TOTAL_FRAMES - 1)),
        0,
        TOTAL_FRAMES - 1
      );
      if (frameIndex !== lastDrawnIndexRef.current) {
        lastDrawnIndexRef.current = frameIndex;
        drawFrameToCanvas(frameIndex);
      }

      // 2. Smooth background horizon blend (#0B0908 -> warm ivory #DDD5C9 along lower horizon)
      const creamFactor = smoothstep(0.49, 0.72, progress);
      if (creamHorizonRef.current) {
        creamHorizonRef.current.style.opacity = String(creamFactor);
      }
      if (bottomFeatherDarkRef.current) {
        bottomFeatherDarkRef.current.style.opacity = String(1 - creamFactor);
      }
      if (bottomFeatherCreamRef.current) {
        bottomFeatherCreamRef.current.style.opacity = String(creamFactor);
      }

      // 3. Progress rail bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.03, progress)})`;
      }

      // 4. Opening scroll cue fade
      if (scrollCueRef.current) {
        const cueOpacity = 1 - smoothstep(0.015, 0.08, progress);
        scrollCueRef.current.style.opacity = String(cueOpacity);
      }

      // 5. Five synchronized editorial typography beats
      // On mobile portrait, keep Beat 1 anchored above the zoomed-out canvas until Beat 5 takes over the top slot.
      const mobilePortrait = isMobilePortraitViewport(window.innerWidth, window.innerHeight);
      const beat1End = mobilePortrait ? 0.74 : 0.18;
      const envelopes = [
        computeBeatEnvelope(progress, 0.0, beat1End, { holdStart: true }),
        computeBeatEnvelope(progress, 0.18, 0.35),
        computeBeatEnvelope(progress, 0.35, 0.52),
        computeBeatEnvelope(progress, 0.52, 0.75),
        computeBeatEnvelope(progress, 0.75, 1.0, { holdEnd: true }),
      ];

      envelopes.forEach((opacity, idx) => {
        const el = beatRefs.current[idx];
        if (!el) return;
        const translateY = (1 - opacity) * 18;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
        el.style.pointerEvents = opacity > 0.35 ? "auto" : "none";
      });

      // 6. Determine active chapter index only when it actually changes
      let nextBeat = 0;
      if (progress >= 0.75) nextBeat = 4;
      else if (progress >= 0.52) nextBeat = 3;
      else if (progress >= 0.35) nextBeat = 2;
      else if (progress >= 0.18) nextBeat = 1;

      if (nextBeat !== activeBeatRef.current) {
        activeBeatRef.current = nextBeat;
        setActiveBeat(nextBeat);
      }
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.00015) {
        currentProgressRef.current = current + delta * 0.11;
      } else {
        currentProgressRef.current = target;
      }

      applyVisualState(currentProgressRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    updateTargetFromScroll();
    applyVisualState(targetProgressRef.current);
    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateTargetFromScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [drawFrameToCanvas]);

  return (
    <div className="relative bg-[#0B0908] text-[#F5EFE6]">
      <Navbar
        activeBeat={activeBeat}
        onNavigateBeat={navigateToProgress}
        onOpenReserve={openReserve}
      />

      {/* Minimal Luxury Preloader */}
      <div
        aria-hidden={isReady}
        className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0B0908] transition-all duration-700 ease-out ${
          isReady ? "opacity-0 pointer-events-none scale-[1.02]" : "opacity-100"
        }`}
      >
        <div className="flex flex-col items-center text-center px-6">
          <div className="flex items-center gap-3">
            <CupLogo className="h-9 w-9" />
            <span className="font-sans text-xs font-semibold tracking-[0.34em] text-[#F8F3EC] uppercase">
              ROAST &amp; STEAM
            </span>
          </div>

          <div className="mt-7 h-[1.5px] w-56 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C88B4B] via-[#F3C68F] to-[#FFF2DF] transition-all duration-150 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          <div className="mt-3.5 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-[#D7CBB9]/75 uppercase">
            <span>CALIBRATING EXTRACTION</span>
            <span className="text-[#F3C68F]">{String(loadProgress).padStart(3, "0")}%</span>
          </div>
        </div>
      </div>

      {/* 550vh Scrollytelling Track */}
      <section
        ref={containerRef}
        aria-label="Roast and Steam Visual Story"
        className="relative h-[550vh] w-full bg-[#0B0908]"
      >
        {/* Sticky Full-Screen Canvas Viewport */}
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0B0908]">
          {/* Dynamic lower-horizon cream backdrop for /second_folder/ */}
          <div
            ref={creamHorizonRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-none"
            style={{
              background:
                "linear-gradient(to bottom, #0B0908 0%, #0B0908 46%, #756B60 55%, #DDD5C9 66%, #DDD5C9 100%)",
            }}
          />

          {/* Overscanned High-DPI Canvas (unscaled on mobile so zoomed-out framing stays intact) */}
          <div className="absolute inset-0 scale-100 md:scale-[1.03] transform-gpu will-change-transform">
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              aria-hidden="true"
            />
          </div>

          {/* Seamless Perimeter Edge Feathering (upper dark café + dual-tone lower horizon) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(11,9,8,0.72) 0%, rgba(11,9,8,0) 8%, rgba(11,9,8,0) 92%, rgba(11,9,8,0.72) 100%)",
              maskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 80%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 52%, transparent 80%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0B0908]/90 via-[#0B0908]/40 to-transparent"
          />

          {/* Bottom Horizon Feather: Espresso (#0B0908) during first half */}
          <div
            ref={bottomFeatherDarkRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36"
            style={{
              background:
                "linear-gradient(to top, rgba(11,9,8,0.94) 0%, rgba(11,9,8,0.52) 45%, rgba(11,9,8,0) 100%)",
            }}
          />

          {/* Bottom Horizon Feather: Warm Ivory-Cream (#DDD5C9) during second half */}
          <div
            ref={bottomFeatherCreamRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-0"
            style={{
              background:
                "radial-gradient(125% 100% at 50% 100%, rgba(221,213,201,0.92) 0%, rgba(221,213,201,0.55) 48%, rgba(221,213,201,0) 100%)",
            }}
          />

          {/* ============================================================== */}
          {/* SYNCHRONIZED EDITORIAL TYPOGRAPHY BEATS (1 - 5)                */}
          {/* ============================================================== */}
          <div className="pointer-events-none relative z-20 mx-auto h-full max-w-7xl px-6 sm:px-10 lg:px-14">
            {/* BEAT 1 (0% - 18%): Centered over opening matte-black cup */}
            <div
              ref={(el) => {
                beatRefs.current[0] = el;
              }}
              className="absolute inset-x-0 top-[14%] sm:top-[15%] flex flex-col items-center text-center px-6 will-change-transform"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C68F]/25 bg-[#0B0908]/60 px-3.5 py-1 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F3C68F]" />
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F3C68F] uppercase">
                  93°C &bull; 9 BAR &bull; SINGLE ORIGIN
                </span>
              </div>

              <h1 className="mt-5 max-w-3xl text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.03] text-white drop-shadow-[0_10px_36px_rgba(0,0,0,0.8)]">
                Pure Origin.{" "}
                <span className="text-crema-gradient">Unmatched Flavor.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-lg leading-relaxed text-[#E6DDD1]/90 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
                Small-batch specialty coffee, precision-roasted and brewed for peak aromatic clarity.
              </p>
            </div>

            {/* Opening Scroll Cue */}
            <div
              ref={scrollCueRef}
              className="pointer-events-none absolute inset-x-0 bottom-7 flex flex-col items-center gap-2"
            >
              <span className="font-mono text-[10px] tracking-[0.28em] text-[#E6DDD1]/70 uppercase">
                Scroll to Brew
              </span>
              <span className="animate-scroll-cue block h-5 w-[1px] bg-gradient-to-b from-[#F3C68F] to-transparent" />
            </div>

            {/* BEAT 2 (18% - 35%): Left-aligned during camera pan to espresso machine */}
            <div
              ref={(el) => {
                beatRefs.current[1] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute inset-x-4 bottom-6 md:inset-x-auto md:bottom-auto md:left-10 lg:left-14 md:top-1/2 md:-translate-y-1/2 max-w-md mx-auto md:mx-0 rounded-3xl bg-gradient-to-r from-[#0B0908]/85 via-[#0B0908]/65 to-[#0B0908]/45 md:to-transparent p-5 sm:p-8 backdrop-blur-md md:backdrop-blur-[6px] will-change-transform"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C68F]/25 bg-[#0B0908]/70 px-3 py-1">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#F3C68F] uppercase">
                  PID THERMAL LOCK &bull; &plusmn;0.1°C
                </span>
              </div>

              <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
                Precision-calibrated{" "}
                <span className="text-crema-gradient">extraction.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DDD4C8]/90">
                Dual-boiler thermal stability holds brew water within a tenth of a degree,
                pairing gentle pre-infusion with steady 9-bar pressure for syrupy, balanced body.
              </p>
            </div>

            {/* BEAT 3 (35% - 52%): Right-aligned during twin-spout espresso pour */}
            <div
              ref={(el) => {
                beatRefs.current[2] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute inset-x-4 bottom-6 md:inset-x-auto md:bottom-auto md:right-10 lg:right-14 md:top-1/2 md:-translate-y-1/2 max-w-md mx-auto md:mx-0 rounded-3xl border border-white/[0.08] bg-[#0B0908]/78 md:bg-[#0B0908]/70 p-5 sm:p-8 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6)] will-change-transform"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C68F]/25 bg-white/[0.04] px-3 py-1">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#F3C68F] uppercase">
                  28S EXTRACTION &bull; 1:2 RATIO
                </span>
              </div>

              <h2 className="mt-4 text-3xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.07] text-white">
                Velvety crema,{" "}
                <span className="text-crema-gradient">captured live.</span>
              </h2>

              <ul className="mt-5 space-y-3 text-sm text-[#E2D9CD]/90">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3C68F]" />
                  <span>
                    Laminar twin-spout flow yielding dense, tiger-striped golden crema.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3C68F]" />
                  <span>
                    Double-walled borosilicate glass engineered for crisp thermal retention.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3C68F]" />
                  <span>
                    Layered tasting profile of roasted cocoa nib and caramelized sugar.
                  </span>
                </li>
              </ul>
            </div>

            {/* BEAT 4 (52% - 75%): Left-aligned during mid-air floating latte glass */}
            <div
              ref={(el) => {
                beatRefs.current[3] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute inset-x-4 bottom-6 md:inset-x-auto md:bottom-auto md:left-10 lg:left-14 md:top-[44%] md:-translate-y-1/2 max-w-md mx-auto md:mx-0 rounded-3xl border border-white/[0.08] bg-[#0B0908]/78 md:bg-[#0B0908]/68 p-5 sm:p-8 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.55)] will-change-transform"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C68F]/25 bg-white/[0.04] px-3 py-1">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#F3C68F] uppercase">
                  62°C MICRO-FOAM &bull; TULIP POUR
                </span>
              </div>

              <h2 className="mt-4 text-3xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.07] text-white">
                Silky micro-foam,{" "}
                <span className="text-crema-gradient">poured to perfection.</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E2D9CD]/90">
                Velvet-textured milk is steamed to 62°C and folded into dense espresso crema,
                balancing natural lactose sweetness with luminous floral aroma.
              </p>
            </div>

            {/* BEAT 5 (75% - 100%): Centered above settled glass & three floating product cards */}
            <div
              ref={(el) => {
                beatRefs.current[4] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute inset-x-0 top-[9%] sm:top-[11%] mx-auto flex max-w-2xl flex-col items-center px-4 sm:px-6 text-center will-change-transform"
            >
              <div className="rounded-3xl bg-[#0B0908]/55 px-5 py-4 sm:px-9 sm:py-6 backdrop-blur-md border border-white/[0.08] shadow-[0_20px_55px_rgba(0,0,0,0.5)]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C68F]/30 bg-white/[0.05] px-3.5 py-1">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#F3C68F] uppercase">
                    WHOLE BEAN &amp; ATELIER GEAR
                  </span>
                </div>

                <h2 className="mt-3.5 text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-white">
                  From whole bean{" "}
                  <span className="text-crema-gradient">to final pour.</span>
                </h2>

                <p className="mt-3 text-sm sm:text-base text-[#E6DDD1]/90">
                  Crafted for home baristas and quiet morning rituals.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openReserve("roasts")}
                    className="rounded-full bg-gradient-to-r from-[#F9DFB8] via-[#F3C68F] to-[#D99B58] px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-[#17110B] shadow-[0_8px_28px_rgba(243,198,143,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_34px_rgba(243,198,143,0.5)] active:scale-[0.98] cursor-pointer"
                  >
                    Shop Specialty Roasts
                  </button>
                  <button
                    type="button"
                    onClick={() => openReserve("gear")}
                    className="rounded-full border border-white/20 bg-white/[0.06] px-6 py-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#F8F3EC] transition-all duration-300 hover:border-[#F3C68F]/60 hover:bg-white/[0.12] hover:text-[#F3C68F] cursor-pointer"
                  >
                    Explore Brewing Gear &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right-Edge Minimalist Telemetry Progress Rail (Desktop, scoped to sticky viewport) */}
          <aside
            aria-label="Story Chapters"
            className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
          >
            <div className="flex flex-col items-end gap-2">
              {CHAPTERS.map((chapter, idx) => {
                const active = activeBeat === idx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => navigateToProgress(chapter.targetProgress)}
                    className="group flex items-center gap-2.5 py-0.5 cursor-pointer"
                  >
                    <span
                      className={`font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                        active
                          ? "text-[#F3C68F] opacity-100"
                          : "text-white/40 opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {chapter.label}
                    </span>
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? "w-5 bg-[#F3C68F] shadow-[0_0_10px_rgba(243,198,143,0.8)]"
                          : "w-1.5 bg-white/30 group-hover:bg-white/65"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Continuous Scroll Progress Track */}
            <div className="mt-1 h-16 w-[2px] overflow-hidden rounded-full bg-white/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#F3C68F] to-[#C88B4B]"
                style={{ transform: "scaleY(0.03)" }}
              />
            </div>
          </aside>
        </div>
      </section>

      <ReserveDrawer
        open={reserveOpen}
        tab={reserveTab}
        onTabChange={setReserveTab}
        onClose={() => setReserveOpen(false)}
      />
    </div>
  );
}
