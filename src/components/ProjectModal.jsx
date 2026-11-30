import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GithubLogo, X } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";

export default function ProjectModal({ project, onClose }) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-black/10 bg-[#F4F3EF] p-5 text-[#111215] shadow-2xl sm:rounded-3xl sm:p-8 dark:border-white/10 dark:bg-[#0F1014] dark:text-[#F4F4F6]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B82F6]">
                  {t(project.category)} · {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-serif-editorial mt-1.5 text-3xl sm:text-4xl"
                >
                  {t(project.title)}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t({ en: "Close details", ar: "إغلاق التفاصيل" })}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#111215] transition-colors hover:border-[#3B82F6] dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Visual Stage (supports multiple views when altImage exists) */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-[#111215] dark:border-white/10">
              {project.image ? (
                <div>
                  <img
                    src={
                      slideIndex === 1 && project.altImage
                        ? project.altImage
                        : project.image
                    }
                    alt={t(project.title)}
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                  {project.altImage && (
                    <div className="flex items-center gap-2 border-t border-white/10 bg-[#0F1014] px-4 py-2.5">
                      {[project.image, project.altImage].map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          className={`min-h-[34px] rounded-full px-3 font-mono text-[11px] transition-colors ${
                            slideIndex === idx
                              ? "bg-[#3B82F6] text-white"
                              : "bg-white/5 text-[#9499A6] hover:text-white"
                          }`}
                        >
                          {t({ en: `View 0${idx + 1}`, ar: `عرض 0${idx + 1}` })}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex min-h-[190px] flex-col justify-between bg-gradient-to-br from-[#0F1014] via-[#151822] to-[#1E3A8A]/45 p-6 text-white">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    CASE STUDY PREVIEW
                  </span>
                  <p className="font-serif-editorial max-w-xl text-2xl italic text-white/95 sm:text-3xl">
                    {t(project.summary)}
                  </p>
                  <span className="font-mono text-[11px] text-[#3B82F6]">
                    {project.stack.join(" · ")}
                  </span>
                </div>
              )}
            </div>

            {/* Challenge & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/10 bg-white/80 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:text-[#9499A6]">
                  {t({ en: "The Challenge", ar: "التحدي" })}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed">
                  {t(project.challenge)}
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-white/80 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:text-[#9499A6]">
                  {t({ en: "The Solution", ar: "الحل الهندسي" })}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed">
                  {t(project.solution)}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:text-[#9499A6]">
                {t({ en: "Tech Stack", ar: "التقنيات المستخدمة" })}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-xs dark:border-white/10 dark:bg-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-black/10 pt-5 dark:border-white/10">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111215] px-5 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.02] dark:bg-white dark:text-[#070709]"
                >
                  <span>{t({ en: "Open Live Site", ar: "زيارة الموقع" })}</span>
                  <ArrowUpRight size={15} />
                </a>
              )}

              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 px-5 py-2 text-xs font-medium transition-colors hover:border-[#3B82F6] dark:border-white/15"
                >
                  <GithubLogo size={16} />
                  <span>{t({ en: "GitHub Repository", ar: "مستودع GitHub" })}</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}// src/components/ProjectModal.jsx
