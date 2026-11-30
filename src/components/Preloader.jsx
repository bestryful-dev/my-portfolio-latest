import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

const WORDS = {
  en: ["Build", "Innovate", "Grow"],
  ar: ["بناء", "ابتكار", "نمو"],
};

export default function Preloader({ onComplete }) {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100);
      const quick = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 250);
      return () => clearTimeout(quick);
    }

    const start = performance.now();
    const duration = 1350;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 34) setWordIndex(0);
      else if (pct < 72) setWordIndex(1);
      else setWordIndex(2);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  const currentWords = WORDS[lang] || WORDS.en;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070709] px-5 py-6 text-[#F4F4F6] sm:px-10 sm:py-8"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#9499A6]">
            <span>
              PORTFOLIO · {t({ en: "Mansoor Al-emad", ar: "منصور العماد" })}
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[44px] px-3 text-[#9499A6] transition-colors hover:text-white"
            >
              {t({ en: "Skip ›", ar: "تخطي ›" })}
            </button>
          </div>

          {/* Center cycling editorial word */}
          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentWords[wordIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="font-serif-editorial text-4xl italic tracking-tight text-white sm:text-6xl"
              >
                {currentWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Bottom counter + progress hairline */}
          <div>
            <div className="mb-3 flex items-end justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9499A6]">
                {t({
                  en: "Bestryful Soft · Engineering Studio",
                  ar: "Bestryful Soft · استوديو هندسة البرمجيات",
                })}
              </span>
              <span className="font-mono text-4xl font-light tabular-nums text-white sm:text-6xl">
                {String(progress).padStart(3, "0")}
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#3B82F6] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}