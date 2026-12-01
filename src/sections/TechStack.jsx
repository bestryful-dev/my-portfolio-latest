// src/sections/TechStack.jsx
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import { MARQUEE_TECHS, TechIcon } from "../components/TechIcons";
import SpotlightCard from "../components/ui/SpotlightCard";

const FILTERS = [
  { id: "all", label: { en: "All Tools", ar: "كل الأدوات" }, categories: null },
  {
    id: "dev",
    label: { en: "Development & Data", ar: "التطوير وقواعد البيانات" },
    categories: ["Full-Stack", "Frontend", "Backend", "Database", "Real-Time"],
  },
  {
    id: "systems",
    label: { en: "Architecture & Media", ar: "الهندسة والوسائط" },
    categories: ["Engineering", "Architecture", "Interface", "Media"],
  },
];

export default function TechStack({ onSelectSkill }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("all");

  const currentFilter = FILTERS.find((f) => f.id === activeFilter);
  const visibleSkills = currentFilter?.categories
    ? PROFILE.skills.filter((s) =>
        currentFilter.categories.includes(s.category.en)
      )
    : PROFILE.skills;

  const marqueeItems = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <section id="stack" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Standalone Big Tech Icons Marquee — pauses on hover, reveals brand color + name underneath */}
      <div
        dir="ltr"
        className="tech-marquee-wrap mb-16 overflow-hidden border-y border-black/10 py-7 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] dark:border-white/10"
      >
        <div className="tech-marquee-track flex w-max items-center gap-12 sm:gap-16">
          {marqueeItems.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="group relative flex flex-col items-center justify-center px-1 py-2"
            >
              <span
                style={tech.color ? { "--brand-color": tech.color } : undefined}
                className={`block transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-115 ${
                  tech.color
                    ? "text-[#8E98A8]/70 group-hover:text-[var(--brand-color)]"
                    : "text-[#8E98A8]/70 group-hover:text-[#111215] dark:group-hover:text-white"
                }`}
              >
                <TechIcon name={tech.name} className="h-9 w-9 sm:h-11 sm:w-11" />
              </span>

              <span className="pointer-events-none mt-2 translate-y-1 font-mono text-[10px] font-medium tracking-wide text-[#111215] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 dark:text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Structural Chapter Divider */}
      <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
        <span>02</span>
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
        <span>{t({ en: "Tech Stack & Ecosystem", ar: "التقنيات والمنظومة" })}</span>
      </div>

      {/* Header + Filter Pills */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif-editorial text-4xl tracking-tight text-[#111215] sm:text-5xl dark:text-white">
            {t({ en: "Tools & technologies ", ar: "أدوات وتقنيات " })}
            <span className="italic text-[#3B82F6]">
              {t({ en: "I build with", ar: "أبني بها" })}
            </span>
          </h2>
          <p className="mt-2.5 max-w-xl text-base text-[#525660] sm:text-lg dark:text-[#9499A6]">
            {t({
              en: "Select any technology card to inspect verified projects and capabilities.",
              ar: "اختر أي تقنية لاستعراض المشاريع والخدمات المرتبطة بها.",
            })}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t({ en: "Filter skills", ar: "تصفية المهارات" })}
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#111215] bg-[#111215] text-white dark:border-white dark:bg-white dark:text-[#070709]"
                    : "border-black/10 bg-white/75 text-[#525660] hover:text-[#111215] dark:border-white/10 dark:bg-[#0F1014]/75 dark:text-[#9499A6] dark:hover:text-white"
                }`}
              >
                {t(filter.label)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Spotlight Tech Cards with Scroll Pop-Up */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill, idx) => {
          const count = PROJECTS.filter((p) =>
            p.stack.includes(skill.name)
          ).length;

          return (
            <motion.div
              key={skill.name}
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
            <SpotlightCard
              theme={theme}
              spotlightSize={220}
              intensity={0.22}
              borderGlow={0.8}
              className="group h-full rounded-2xl"
            >
              <button
                type="button"
                onClick={() => onSelectSkill(skill)}
                className="flex min-h-[132px] w-full flex-col justify-between p-5 text-start"
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#3B82F6] dark:border-white/10 dark:bg-white/[0.04]">
                      <TechIcon name={skill.name} className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#525660] dark:text-[#9499A6]">
                      {t(skill.category)}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#525660] transition-colors group-hover:text-[#3B82F6] dark:text-[#9499A6]">
                    {t({ en: "Inspect", ar: "استعراض" })}
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                <div className="mt-5 flex items-end justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#111215] dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="rounded-full border border-black/10 px-2.5 py-0.5 font-mono text-[11px] text-[#525660] dark:border-white/10 dark:text-[#9499A6]">
                    {count}{" "}
                    {count === 1
                      ? t({ en: "project", ar: "مشروع" })
                      : t({ en: "projects", ar: "مشاريع" })}
                  </span>
                </div>
              </button>
            </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}