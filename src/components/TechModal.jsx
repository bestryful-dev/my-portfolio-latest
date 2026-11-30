import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { CAPABILITIES, PROJECTS } from "../data/portfolioData";

export default function TechModal({ skill, onClose, onSelectProject }) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!skill) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [skill, onClose]);

  const matchingProjects = skill
    ? PROJECTS.filter((p) => p.stack.includes(skill.name))
    : [];
  const matchingCapabilities = skill
    ? CAPABILITIES.filter((c) => c.stack.includes(skill.name))
    : [];

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tech-modal-title"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            data-lenis-prevent
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            className="custom-scrollbar max-h-[85svh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-3xl border border-black/10 bg-[#F4F3EF] p-5 text-[#111215] shadow-2xl sm:rounded-3xl sm:p-7 dark:border-white/10 dark:bg-[#0F1014] dark:text-[#F4F4F6]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4 dark:border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B82F6]">
                  {t(skill.category)}
                </p>
                <h3
                  id="tech-modal-title"
                  className="font-serif-editorial mt-1 text-3xl"
                >
                  {skill.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t({ en: "Close skill details", ar: "إغلاق" })}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-black/10 bg-white text-[#111215] hover:border-[#3B82F6] dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:text-[#9499A6]">
                  {t({ en: "Verified Projects", ar: "المشاريع المرتبطة" })}
                </h4>

                {matchingProjects.length > 0 ? (
                  <div className="mt-2.5 space-y-2">
                    {matchingProjects.map((project, idx) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="group flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-black/10 bg-white/85 px-4 py-3 text-start text-sm transition-colors hover:border-[#3B82F6] dark:border-white/10 dark:bg-white/[0.04]"
                      >
                        <div>
                          <span className="font-mono text-[10px] text-[#525660] dark:text-[#9499A6]">
                            {String(idx + 1).padStart(2, "0")} · {project.year}
                          </span>
                          <p className="font-medium group-hover:text-[#3B82F6]">
                            {t(project.title)}
                          </p>
                        </div>
                        <ArrowUpRight size={16} className="shrink-0 text-[#525660] group-hover:text-[#3B82F6] dark:text-[#9499A6]" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-[#525660] dark:text-[#9499A6]">
                    {t({
                      en: "Integrated across core production systems.",
                      ar: "مدمج في أنظمة الإنتاج الأساسية.",
                    })}
                  </p>
                )}
              </div>

              {matchingCapabilities.length > 0 && (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:text-[#9499A6]">
                    {t({ en: "Related Expertise", ar: "الخدمات المرتبطة" })}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {matchingCapabilities.map((cap) => (
                      <li
                        key={cap.id}
                        className="rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm dark:border-white/10 dark:bg-white/[0.02]"
                      >
                        {t(cap.title)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}// src/components/TechModal.jsx
