import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { PROFILE } from "../data/portfolioData";
import ProfileCard from "../components/ui/ProfileCard";

const ROTATING_ROLES = {
  en: [
    "Full-Stack Software Engineer",
    "Instant-Speed Web Architect",
    "Real-Time Systems Builder",
  ],
  ar: [
    "مهندس برمجيات متكامل",
    "مطور مواقع فائقة السرعة",
    "باني أنظمة التفاعل اللحظية",
  ],
};

export default function Hero() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  const roles = ROTATING_ROLES[lang] || ROTATING_ROLES.en;

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [roles.length, reduceMotion]);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-16"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left editorial typography */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
            {PROFILE.brand.name} · {t(PROFILE.location)}
          </p>

          <h1 className="font-serif-editorial mt-4 text-5xl leading-[0.98] tracking-tight text-[#111215] sm:text-7xl dark:text-white">
            {t(PROFILE.name)}
          </h1>

          {/* Rotating Editorial Italic Subtitle */}
          <div className="mt-3 flex min-h-[2.4rem] flex-wrap items-baseline gap-2 text-xl sm:text-2xl">
            <span className="text-[#525660] dark:text-[#9499A6]">
              {t({ en: "Founder &", ar: "المؤسس —" })}
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="font-serif-editorial italic text-[#3B82F6]"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#525660] sm:text-base dark:text-[#9499A6]">
            {t(PROFILE.heroSubline)}
          </p>

          {/* Primary buttons matching the reference aesthetic */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#works"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#111215] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02] dark:bg-white dark:text-[#070709]"
            >
              {t({ en: "See Works", ar: "تصفح الأعمال" })}
            </a>

            <a
              href="#stack"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-black/15 bg-white/70 px-5 py-2.5 text-sm font-medium text-[#111215] backdrop-blur-sm transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:bg-white/5 dark:text-[#F4F4F6]"
            >
              {t({ en: "Explore Tech Stack", ar: "استكشف التقنيات" })}
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-black/15 bg-transparent px-5 py-2.5 text-sm font-medium text-[#525660] transition-colors hover:text-[#111215] dark:border-white/15 dark:text-[#9499A6] dark:hover:text-white"
            >
              {t({ en: "Reach out...", ar: "تواصل معي..." })}
            </a>
          </div>

          {/* Micro link row */}
          <div className="mt-7 flex flex-wrap items-center gap-5 font-mono text-xs text-[#525660] dark:text-[#9499A6]">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-[#3B82F6]"
            >
              <GithubLogo size={15} />
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href={PROFILE.links.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-[#3B82F6]"
            >
              <span>Bestryful Soft</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-[#3B82F6]"
            >
              <span>{PROFILE.links.email}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>

        {/* Right 3D Tilting & Holographic Studio ProfileCard */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <ProfileCard
            avatarUrl="/images/myImage.png"
            miniAvatarUrl="/images/myImage.png"
            name={t(PROFILE.name)}
            title={t({ en: "Bestryful Soft · Yemen", ar: "Bestryful Soft · اليمن" })}
            handle="bestryful-dev"
            status={t({ en: "Yemen · Global", ar: "اليمن · عالمياً" })}
            contactText={t({ en: "Contact", ar: "تواصل" })}
            sketchHint={t({ en: "HOVER / TAP SKETCH", ar: "مرّر أو اضغط للتأثير" })}
            sketchActiveLabel={t({ en: "GRAPHITE: ACTIVE", ar: "النمط الرمادي" })}
            theme={theme}
            onContactClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
      </div>
    </section>
  );
}// src/sections/Hero.jsx







