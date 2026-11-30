import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { CAPABILITIES, PROJECTS } from "../data/portfolioData";
import FlowingMenu from "../components/ui/FlowingMenu";

export default function Capabilities({ onSelectProject }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = CAPABILITIES[activeIndex] || CAPABILITIES[0];
  const proofProject = PROJECTS[activeIndex] || PROJECTS[0];

  const menuItems = CAPABILITIES.map((item, idx) => ({
    text: t(item.title),
    marquee: `${String(idx + 1).padStart(2, "0")} · ${t(item.title)}`,
    meta: item.stack.slice(0, 3).join(" · "),
    image: PROJECTS[idx]?.image,
  }));

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Structural Chapter Divider */}
      <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
        <span>06</span>
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
        <span>{t({ en: "Expertise & Capabilities", ar: "الخبرات والخدمات" })}</span>
      </div>

      {/* Header */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif-editorial text-4xl tracking-tight text-[#111215] sm:text-5xl dark:text-white">
            {t({ en: "How I bring ideas ", ar: "كيف أحول الأفكار " })}
            <span className="italic text-[#3B82F6]">
              {t({ en: "to life", ar: "إلى واقع رقمي" })}
            </span>
          </h2>
          <p className="mt-2.5 max-w-xl text-sm text-[#525660] sm:text-base dark:text-[#9499A6]">
            {t({
              en: "Hover or select any discipline row to inspect deliverables and live project proof.",
              ar: "مرّر أو اضغط على أي مجال لاستعراض المخرجات والمشاريع التطبيقية المرتبطة به.",
            })}
          </p>
        </div>

        <a
          href="#contact"
          className="inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-full border border-black/15 bg-white/80 px-5 text-xs font-medium text-[#111215] backdrop-blur-sm transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:bg-white/5 dark:text-white"
        >
          <span>{t({ en: "Discuss a project", ar: "ناقش مشروعك" })}</span>
          <ArrowUpRight size={15} />
        </a>
      </div>

      {/* React Bits FlowingMenu + Selected Proof Panel */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden border-y border-black/10 dark:border-white/10"
      >
        <div className="h-[290px] sm:h-[340px]">
          <FlowingMenu
            items={menuItems}
            activeIndex={activeIndex}
            onItemClick={(_, idx) => setActiveIndex(idx)}
            align="left"
            showIndex
            showArrow
            dimInactive
            carryContent
            bandRadius={18}
            bandInset={6}
            speed={65}
            bgColor="transparent"
            textColor={theme === "dark" ? "#F4F4F6" : "#111215"}
            marqueeBgColor={theme === "dark" ? "#F4F4F6" : "#111215"}
            marqueeTextColor={theme === "dark" ? "#070709" : "#F4F3EF"}
            borderColor={
              theme === "dark"
                ? "rgba(255,255,255,0.10)"
                : "rgba(0,0,0,0.10)"
            }
          />
        </div>

        {/* Selected Discipline Details + Proof Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-6 border-t border-black/10 px-2 py-8 sm:px-4 lg:grid-cols-12 dark:border-white/10"
          >
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                {String(activeIndex + 1).padStart(2, "0")} · {t(activeItem.title)}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#525660] sm:text-base dark:text-[#9499A6]">
                {t(activeItem.description)}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeItem.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 font-mono text-xs text-[#111215] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F4F4F6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {proofProject && (
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => onSelectProject?.(proofProject)}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 bg-white/75 p-5 text-start backdrop-blur-sm transition-colors hover:border-[#3B82F6] dark:border-white/10 dark:bg-[#0F1014]/80"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#3B82F6]">
                      {t({ en: "Featured Proof", ar: "مشروع تطبيقي" })} ·{" "}
                      {proofProject.year}
                    </span>
                    <p className="font-serif-editorial mt-2 text-2xl text-[#111215] transition-colors group-hover:text-[#3B82F6] dark:text-white">
                      {t(proofProject.title)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525660] dark:text-[#9499A6]">
                      {t(proofProject.summary)}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#111215] group-hover:text-[#3B82F6] dark:text-white">
                    {t({ en: "Inspect Case Study", ar: "عرض تفاصيل المشروع" })}
                    <ArrowUpRight size={14} />
                  </span>
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}