import { useState } from "react";
import {
  Briefcase,
  Check,
  Copy,
  GithubLogo,
  Globe,
  GraduationCap,
  MapPin,
  Translate,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { PROFILE } from "../data/portfolioData";
import Lanyard from "../components/ui/Lanyard";
import ScrollStack, { ScrollStackItem } from "../components/ui/ScrollStack";

const BESTRYFUL_BACK_CARD = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="720" viewBox="0 0 512 720">
    <rect width="512" height="720" fill="#0B0D14"/>
    <circle cx="256" cy="300" r="96" fill="none" stroke="#3B82F6" stroke-opacity="0.35" stroke-width="2"/>
    <path d="M256 226L274 282L330 300L274 318L256 374L238 318L182 300L238 282Z" fill="#3B82F6"/>
    <text x="256" y="455" text-anchor="middle" fill="#F4F4F6" font-family="system-ui, sans-serif" font-size="30" font-weight="700">BESTRYFUL SOFT</text>
    <text x="256" y="492" text-anchor="middle" fill="#9499A6" font-family="monospace" font-size="14" letter-spacing="4">BUILD • INNOVATE • GROW</text>
    <text x="256" y="620" text-anchor="middle" fill="#3B82F6" font-family="monospace" font-size="13">AMANAT AL ASIMAH · YEMEN</text>
  </svg>`
)}`;

export default function About() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const exp = PROFILE.experience[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Structural Chapter Divider */}
      <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
        <span>04</span>
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
        <span>{t({ en: "About & Timeline", ar: "السيرة والمسار" })}</span>
      </div>

      {/* Bio + Dropping / Swinging 3D Lanyard ID Card */}
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-serif-editorial text-4xl tracking-tight text-[#111215] sm:text-5xl dark:text-white">
            {t({ en: "Engineering systems with ", ar: "بناء أنظمة ويب " })}
            <span className="italic text-[#3B82F6]">
              {t({ en: "clarity & speed", ar: "بدقة وسرعة فائقة" })}
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#525660] sm:text-base dark:text-[#9499A6]">
            {t(PROFILE.bio)}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-[#525660] dark:text-[#9499A6]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-[#3B82F6]" />
              {t(PROFILE.location)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Translate size={15} className="text-[#3B82F6]" />
              {t({ en: "Arabic · English", ar: "العربية · الإنجليزية" })}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 text-xs font-medium text-[#111215] transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:bg-white/5 dark:text-[#F4F4F6]"
            >
              {copied ? (
                <Check size={15} className="text-[#3B82F6]" />
              ) : (
                <Copy size={15} />
              )}
              <span>
                {copied
                  ? t({ en: "Email copied", ar: "تم نسخ البريد" })
                  : PROFILE.links.email}
              </span>
            </button>

            <a
              href={PROFILE.links.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 text-xs font-medium text-[#111215] transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:bg-white/5 dark:text-[#F4F4F6]"
            >
              <Globe size={15} className="text-[#3B82F6]" />
              <span>Bestryful Soft</span>
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 text-xs font-medium text-[#111215] transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:bg-white/5 dark:text-[#F4F4F6]"
            >
              <GithubLogo size={15} className="text-[#3B82F6]" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* 3D WebGL Lanyard Badge (Drops down & swings on strap) */}
        <div className="lg:col-span-5">
          <div className="relative h-[430px] w-full overflow-hidden rounded-3xl border border-black/10 bg-black/[0.02] sm:h-[490px] dark:border-white/10 dark:bg-white/[0.02]">
            <Lanyard
              frontImage="/images/myImage.png"
              backImage={BESTRYFUL_BACK_CARD}
              imageFit="cover"
              cardColor={theme === "dark" ? "#131724" : "#E6E4DC"}
              finish="holographic"
              strapColor={theme === "dark" ? "#0E1118" : "#1E293B"}
              metal="silver"
              size={0.52}
              strapLength={0.52}
              intro
            />
            <span className="pointer-events-none absolute bottom-3 start-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#525660] dark:text-[#9499A6]">
              {t({ en: "Drag or click badge to flip", ar: "اسحب البطاقة أو اضغط لقلبها" })}
            </span>
          </div>
        </div>
      </div>

      {/* React Bits ScrollStack Timeline */}
      <div className="mt-14">
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          itemDistance={44}
          itemStackDistance={22}
          stackPosition={124}
          itemScale={0.04}
          dimAmount={0.16}
          holdDistance={90}
        >
          <ScrollStackItem>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:border-white/10 dark:text-[#9499A6]">
              <span className="inline-flex items-center gap-2 text-[#3B82F6]">
                <Briefcase size={15} />
                01 · {t({ en: "Leadership & Engineering", ar: "القيادة والهندسة" })}
              </span>
              <span>{t(exp.period)}</span>
            </div>

            <h3 className="font-serif-editorial mt-4 text-2xl sm:text-3xl">
              {t(exp.role)} — {exp.company}
            </h3>
            <p className="mt-1 text-xs text-[#525660] dark:text-[#9499A6]">
              {t(exp.location)} · {t(exp.type)}
            </p>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#525660] dark:text-[#9499A6]">
              {(exp.highlights[lang] || exp.highlights.en).map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-[#3B82F6]">
                    –
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </ScrollStackItem>

          <ScrollStackItem>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#525660] dark:border-white/10 dark:text-[#9499A6]">
              <span className="inline-flex items-center gap-2 text-[#3B82F6]">
                <GraduationCap size={16} />
                02 · {t({ en: "Education", ar: "التعليم الجامعي" })}
              </span>
              <span>{PROFILE.education.period}</span>
            </div>

            <h3 className="font-serif-editorial mt-4 text-2xl sm:text-3xl">
              {t(PROFILE.education.degree)}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#525660] dark:text-[#9499A6]">
              {t(PROFILE.education.institution)}
            </p>
          </ScrollStackItem>
        </ScrollStack>
      </div>
    </section>
  );
}// src/sections/About.jsx
