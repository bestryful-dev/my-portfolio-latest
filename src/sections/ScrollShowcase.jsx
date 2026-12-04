import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";

const TOTAL_FRAMES = 121; // frame_000 through frame_120
const LAST_INDEX = TOTAL_FRAMES - 1;

const frameSrc = (index) =>
  `/images/scroll/frame_${String(index).padStart(3, "0")}_delay-0.042s.webp`;

export default function ScrollShowcase() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const rafRef = useRef(0);
  const loadingStartedRef = useRef(false);

  const [ctaActive, setCtaActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Beat opacities synced directly to the 121 video frames
  const beat1Opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.28, 0.37],
    [1, 1, 1, 0]
  );
  const beat2Opacity = useTransform(
    scrollYProgress,
    [0.35, 0.45, 0.65, 0.75],
    [0, 1, 1, 0]
  );
  const beat3Opacity = useTransform(
    scrollYProgress,
    [0.74, 0.85, 1],
    [0, 1, 1]
  );
  const beat3Y = useTransform(scrollYProgress, [0.74, 0.88], [18, 0]);
  const progressBarScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Draw the exact frame (or nearest loaded frame on slow connections)
  const drawFrame = (requestedIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frames = framesRef.current;
    let img = frames[requestedIndex];

    if (!img) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (requestedIndex - offset >= 0 && frames[requestedIndex - offset]) {
          img = frames[requestedIndex - offset];
          break;
        }
        if (
          requestedIndex + offset < TOTAL_FRAMES &&
          frames[requestedIndex + offset]
        ) {
          img = frames[requestedIndex + offset];
          break;
        }
      }
    }

    if (!img || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // 1.06x crop keeps the bottom-right corner mark out of frame cleanly
    // Centers the video's 48.7% subject axis at 50% on both mobile (375px) & desktop
    const scale = Math.max(cw / iw, ch / ih) * 1.06;
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = Math.min(0, Math.max(cw - dw, cw * 0.5 - dw * 0.487));
    const dy = (ch - dh) * 0.42;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  // Size canvas cleanly to match device pixel ratio
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const maxDpr = window.innerWidth < 768 ? 1 : 1.75;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.round(parent.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(parent.clientHeight * dpr));
      drawFrame(reduceMotion ? LAST_INDEX : targetFrameRef.current);
    };

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    resize();

    return () => observer.disconnect();
  }, [reduceMotion]);

  // Low-bandwidth progressive frame loader (triggers only as user approaches)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;

    const loadSingle = (index) =>
      new Promise((resolve) => {
        if (framesRef.current[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[index] = img;
            if (
              index === targetFrameRef.current ||
              (reduceMotion && index === LAST_INDEX) ||
              (index === 0 && targetFrameRef.current < 4)
            ) {
              drawFrame(reduceMotion ? LAST_INDEX : targetFrameRef.current);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameSrc(index);
      });

    const startPreload = async () => {
      if (loadingStartedRef.current) return;
      loadingStartedRef.current = true;

      if (reduceMotion) {
        await loadSingle(LAST_INDEX);
        return;
      }

      // Priority pass: key frames first (0, 120, and every 6th frame)
      const priority = [0, LAST_INDEX];
      for (let i = 6; i < LAST_INDEX; i += 6) priority.push(i);
      await Promise.all(priority.map(loadSingle));

      // Stream remaining frames in gentle batches (3 on mobile, 6 on desktop)
      const batchSize = window.innerWidth < 768 ? 3 : 6;
      const rest = [];
      for (let i = 1; i < LAST_INDEX; i++) {
        if (i % 6 !== 0) rest.push(i);
      }
      for (let i = 0; i < rest.length; i += batchSize) {
        if (cancelled) break;
        await Promise.all(rest.slice(i, i + batchSize).map(loadSingle));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startPreload();
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reduceMotion]);

  // Scrub frames smoothly at 60fps
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduceMotion) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const nextFrame = Math.round(clamped * LAST_INDEX);

    if (nextFrame !== targetFrameRef.current) {
      targetFrameRef.current = nextFrame;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(nextFrame));
    }

    const ready = clamped >= 0.74;
    if (ready !== ctaActive) setCtaActive(ready);
  });

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  if (reduceMotion) {
    return (
      <section
        id="showcase"
        ref={containerRef}
        className="relative h-[85svh] w-full overflow-hidden bg-[#070709]"
      >
        <canvas ref={canvasRef} className="h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070709] via-transparent to-[#070709]" />
        <div className="absolute inset-x-0 bottom-12 z-20 flex flex-col items-center px-4 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">
            {t({
              en: "Best in Quality · Beautiful in Design",
              ar: "الأفضل جودةً · والأجمل تصميماً",
            })}
          </p>
          <a
            href="https://bestryful.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-white px-6 text-xs font-semibold text-[#070709] shadow-xl transition-transform hover:scale-[1.03]"
          >
            <span>{t({ en: "Visit Bestryful Soft", ar: "زيارة Bestryful Soft" })}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      id="showcase"
      ref={containerRef}
      aria-label={t({ en: "Bestryful Soft Showcase", ar: "عرض Bestryful Soft" })}
      className="relative h-[220svh] w-full md:h-[290svh]"
    >
      {/* Full-width edge-to-edge sticky cinema stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#070709]">
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Seamless top & bottom edge melts + subtle lower readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F4F3EF] via-[#070709]/60 to-transparent dark:from-[#070709] dark:via-[#070709]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#F4F3EF] via-[#070709]/80 to-transparent dark:from-[#070709] dark:via-[#070709]/85"
        />

        {/* Top chapter title removed for clean full-bleed cinema */}

        {/* Beat 1 (0% -> 37%) */}
        <motion.div
          style={{ opacity: beat1Opacity }}
          className="pointer-events-none absolute inset-x-0 bottom-14 z-10 mx-auto max-w-6xl px-4 sm:bottom-20 sm:px-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
            {t({
              en: "Custom Stores · Real-Time Apps · Bilingual Web",
              ar: "متاجر مخصصة · تطبيقات لحظية · مواقع ثنائية اللغة",
            })}
          </p>
          <h2 className="font-serif-editorial mt-2 max-w-2xl text-3xl leading-tight text-white drop-shadow-md sm:text-5xl">
            {t({
              en: "Ideas engineered into ",
              ar: "أفكار تُصاغ إلى ",
            })}
            <span className="italic text-[#60A5FA]">
              {t({ en: "living interfaces.", ar: "واجهات رقمية حية." })}
            </span>
          </h2>
        </motion.div>

        {/* Beat 2 (35% -> 75%) */}
        <motion.div
          style={{ opacity: beat2Opacity }}
          className="pointer-events-none absolute inset-x-0 bottom-14 z-10 mx-auto max-w-6xl px-4 sm:bottom-20 sm:px-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60A5FA]">
            {t({
              en: "Engineered for Yemen & global networks",
              ar: "مهيأة لشبكات اليمن والأسواق العالمية",
            })}
          </p>
          <h2 className="font-serif-editorial mt-2 max-w-2xl text-3xl leading-tight text-white drop-shadow-md sm:text-5xl">
            {t({
              en: "Built for ",
              ar: "مصممة للفتح الفوري — ",
            })}
            <span className="italic text-[#60A5FA]">
              {t({ en: "instant speed—anywhere.", ar: "على أي سرعة اتصال." })}
            </span>
          </h2>
        </motion.div>

        {/* Beat 3 (74% -> 100%): Final Bestryful Logo Lockup + End CTA (centered in EN & AR) */}
        <motion.div
          style={{ opacity: beat3Opacity, y: beat3Y }}
          className={`absolute inset-x-0 bottom-14 z-20 mx-auto flex max-w-xl flex-col items-center px-4 text-center sm:bottom-20 ${
            ctaActive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/80">
            {t({
              en: "Best in Quality · Beautiful in Design",
              ar: "الأفضل جودةً · والأجمل تصميماً",
            })}
          </p>

          <a
            href="https://bestryful.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white px-7 py-2.5 text-sm font-semibold text-[#070709] shadow-2xl shadow-[#3B82F6]/30 transition-transform hover:scale-[1.04]"
          >
            <span>
              {t({ en: "Visit Bestryful Soft", ar: "زيارة Bestryful Soft" })}
            </span>
            <ArrowUpRight size={17} weight="bold" />
          </a>

          <span className="mt-2 font-mono text-[10px] tracking-[0.18em] text-white/55">
            bestryful.com
          </span>
        </motion.div>

        {/* Bottom Scrub Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10"
        >
          <motion.div
            style={{ scaleX: progressBarScale }}
            className="h-full origin-left bg-[#3B82F6]"
          />
        </div>
      </div>
    </section>
  );
}