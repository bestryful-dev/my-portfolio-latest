import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Rows, SquaresFour } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { PROJECTS } from "../data/portfolioData";
import SpotlightCard from "../components/ui/SpotlightCard";

export default function Works({ onSelectProject }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState("bento");

  return (
    <section
      id="works"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Structural Chapter Divider */}
      <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
        <span>01</span>
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
        <span>{t({ en: "Selected Works", ar: "الأعمال المختارة" })}</span>
      </div>

      {/* Header + View Switcher */}
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif-editorial text-4xl tracking-tight text-[#111215] sm:text-5xl dark:text-white">
            {t({ en: "Featured ", ar: "مشاريع " })}
            <span className="italic text-[#3B82F6]">
              {t({ en: "case studies", ar: "ودراسات حالة" })}
            </span>
          </h2>
          <p className="mt-2.5 max-w-xl text-base leading-relaxed text-[#525660] sm:text-lg dark:text-[#9499A6]">
            {t({
              en: "Select any build to inspect its challenge, engineering approach, and full technology stack.",
              ar: "اختر أي مشروع لاستعراض التحديات والحلول الهندسية والتقنيات المستخدمة.",
            })}
          </p>
        </div>

        {/* Bento / Index Toggle */}
        <div
          role="group"
          aria-label={t({ en: "Layout view", ar: "طريقة العرض" })}
          className="inline-flex w-fit items-center rounded-full border border-black/10 bg-white/80 p-1 backdrop-blur-md dark:border-white/10 dark:bg-[#0F1014]/80"
        >
          <button
            type="button"
            onClick={() => setViewMode("bento")}
            aria-pressed={viewMode === "bento"}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
              viewMode === "bento"
                ? "bg-[#111215] text-white dark:bg-white dark:text-[#070709]"
                : "text-[#525660] hover:text-[#111215] dark:text-[#9499A6] dark:hover:text-white"
            }`}
          >
            <SquaresFour size={15} />
            <span>{t({ en: "Bento Grid", ar: "شبكة" })}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("index")}
            aria-pressed={viewMode === "index"}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
              viewMode === "index"
                ? "bg-[#111215] text-white dark:bg-white dark:text-[#070709]"
                : "text-[#525660] hover:text-[#111215] dark:text-[#9499A6] dark:hover:text-white"
            }`}
          >
            <Rows size={15} />
            <span>{t({ en: "Index List", ar: "قائمة" })}</span>
          </button>
        </div>
      </div>

      {/* Bento Grid View with SpotlightCard + Scroll Pop-Up */}
      {viewMode === "bento" ? (
        <div className="grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={index === 0 ? "md:col-span-2" : ""}
            >
            <SpotlightCard
              theme={theme}
              spotlightSize={320}
              intensity={0.2}
              borderGlow={0.85}
              className="group h-full rounded-3xl"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className={`flex h-full w-full flex-col justify-between p-4 text-start sm:p-5 ${
                  index === 0 ? "lg:grid lg:grid-cols-12 lg:gap-6" : ""
                }`}
              >
                {/* Preview Frame with subtle bottom scrim blending */}
                <div
                  className={`relative overflow-hidden rounded-2xl border border-black/10 bg-[#111215] dark:border-white/10 ${
                    index === 0
                      ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[260px]"
                      : "aspect-[16/10]"
                  }`}
                >
                  {project.image && (
                    <>
                      <img
                        src={project.image}
                        alt={t(project.title)}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090B0E]/80 to-transparent" />
                    </>
                  )}
                </div>

                {/* Card Body */}
                <div
                  className={`flex flex-col justify-between pt-4 ${
                    index === 0 ? "lg:col-span-6 lg:py-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#525660] dark:text-[#9499A6]">
                      <span>
                        {String(index + 1).padStart(2, "0")} · {t(project.category)} ·{" "}
                        {project.year}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 transition-colors group-hover:border-[#3B82F6] group-hover:text-[#3B82F6] dark:border-white/10">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>

                    <h3 className="font-serif-editorial mt-2.5 text-2xl text-[#111215] transition-colors group-hover:text-[#3B82F6] sm:text-3xl dark:text-white">
                      {t(project.title)}
                    </h3>

                    <p className="mt-2 text-base leading-relaxed text-[#525660] dark:text-[#9499A6]">
                      {t(project.summary)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#525660] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#9499A6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </SpotlightCard>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Index List View */
        <div className="divide-y divide-black/10 overflow-hidden rounded-3xl border border-black/10 bg-white/80 backdrop-blur-xl dark:divide-white/10 dark:border-white/10 dark:bg-[#0F1014]/80">
          {PROJECTS.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group grid w-full min-h-[44px] gap-4 px-5 py-6 text-start transition-colors hover:bg-black/[0.03] sm:grid-cols-12 sm:items-center sm:px-7 dark:hover:bg-white/[0.03]"
            >
              <div className="font-mono text-xs text-[#525660] sm:col-span-2 dark:text-[#9499A6]">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-0.5 text-[11px] opacity-75">{project.year}</p>
              </div>

              <div className="sm:col-span-5">
                <h3 className="font-serif-editorial text-2xl text-[#111215] transition-colors group-hover:text-[#3B82F6] dark:text-white">
                  {t(project.title)}
                </h3>
                <p className="mt-1 text-sm text-[#525660] dark:text-[#9499A6]">
                  {t(project.summary)}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:col-span-4">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/10 px-2.5 py-1 font-mono text-[11px] text-[#525660] dark:border-white/10 dark:text-[#9499A6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end sm:col-span-1">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#525660] transition-colors group-hover:border-[#3B82F6] group-hover:text-[#3B82F6] dark:border-white/10 dark:text-[#9499A6]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}// src/sections/Works.jsx
