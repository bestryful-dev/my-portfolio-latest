import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Globe, List, Moon, Sun, X } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

const NAV_ITEMS = [
  { href: "#top", label: { en: "Home", ar: "الرئيسية" } },
  { href: "#works", label: { en: "Work", ar: "الأعمال" } },
  { href: "#capabilities", label: { en: "Expertise", ar: "الخدمات" } },
  { href: "#stack", label: { en: "Tech Stack", ar: "التقنيات" } },
  { href: "#about", label: { en: "About", ar: "نبذة" } },
];

export default function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [inShowcase, setInShowcase] = useState(false);

  useEffect(() => {
    const checkShowcase = () => {
      const showcase = document.getElementById("showcase");
      if (!showcase) return;
      const rect = showcase.getBoundingClientRect();
      const active =
        rect.top <= window.innerHeight * 0.25 &&
        rect.bottom >= window.innerHeight * 0.85;
      setInShowcase((prev) => (prev === active ? prev : active));
      if (active) setOpen(false);
    };

    checkShowcase();
    window.addEventListener("scroll", checkShowcase, { passive: true });
    window.addEventListener("resize", checkShowcase);
    return () => {
      window.removeEventListener("scroll", checkShowcase);
      window.removeEventListener("resize", checkShowcase);
    };
  }, []);

  return (
    <header
      aria-hidden={inShowcase}
      className={`sticky top-3 z-40 mx-auto max-w-5xl px-3 transition-all duration-500 ease-out sm:top-5 sm:px-6 ${
        inShowcase
          ? "pointer-events-none -translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/80 px-2.5 py-1.5 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0F1014]/80 dark:shadow-black/40">
        {/* Custom Bestryful Soft Emblem */}
        <a
          href="#top"
          aria-label="Bestryful Soft Home"
          className="inline-flex min-h-[40px] items-center gap-2.5 ps-1.5 pe-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111215] text-white dark:bg-white dark:text-[#070709]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6Z" />
            </svg>
          </span>
          <span className="hidden text-xs font-semibold tracking-tight text-[#111215] sm:inline dark:text-[#F4F4F6]">
            Bestryful
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[38px] items-center rounded-full px-3.5 text-xs font-medium text-[#525660] transition-colors hover:bg-black/5 hover:text-[#111215] dark:text-[#9499A6] dark:hover:bg-white/10 dark:hover:text-white"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        {/* Pill Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={t({ en: "Toggle theme", ar: "تبديل المظهر" })}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#111215] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-[#F4F4F6] dark:hover:bg-white/10"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t({ en: "Switch language", ar: "تغيير اللغة" })}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/10 px-3 text-xs font-medium text-[#111215] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-[#F4F4F6] dark:hover:bg-white/10"
          >
            <Globe size={15} className="text-[#3B82F6]" />
            <span>{lang === "en" ? "AR" : "EN"}</span>
          </button>

          <a
            href="#contact"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-[#111215] px-4 text-xs font-medium text-white transition-transform hover:scale-[1.02] sm:inline-flex dark:bg-white dark:text-[#070709]"
          >
            <span>{t({ en: "Say hi", ar: "تواصل" })}</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={t({ en: "Menu", ar: "القائمة" })}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#111215] md:hidden dark:border-white/10 dark:text-white"
          >
            {open ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile"
            className="mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-2 shadow-xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#0F1014]/95"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium text-[#111215] hover:bg-black/5 dark:text-[#F4F4F6] dark:hover:bg-white/10"
              >
                {t(item.label)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 flex min-h-[44px] items-center justify-between rounded-xl bg-[#3B82F6] px-4 text-sm font-medium text-white"
            >
              <span>{t({ en: "Start a project", ar: "ابدأ مشروعك" })}</span>
              <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}// src/components/Navbar.jsx
