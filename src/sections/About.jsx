import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  DownloadSimple,
  FilePdf,
  Globe,
  GraduationCap,
  MapPin,
  Translate,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { PROFILE } from "../data/portfolioData";
import ScrollStack, { ScrollStackItem } from "../components/ui/ScrollStack";

const Lanyard = lazy(() => import("../components/ui/Lanyard"));

export default function About() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [backCardUrl, setBackCardUrl] = useState("");
  const [showLanyard, setShowLanyard] = useState(false);
  const lanyardHostRef = useRef(null);
  const exp = PROFILE.experience[0];

  useEffect(() => {
    const el = lanyardHostRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowLanyard(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Compose crisp 512x720 lanyard back face using your real /bestryful-logo.png
  useEffect(() => {
    let active = true;
    const logo = new Image();
    logo.onload = () => {
      if (!active) return;
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 720;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#0B0D14";
      ctx.fillRect(0, 0, 512, 720);

      // Subtle glow behind logo
      const glow = ctx.createRadialGradient(256, 280, 20, 256, 280, 170);
      glow.addColorStop(0, "rgba(59, 130, 246, 0.25)");
      glow.addColorStop(1, "rgba(11, 13, 20, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 512, 720);

      // Draw centered /bestryful-logo.png inside rounded clip
      const size = 180;
      const x = (512 - size) / 2;
      const y = 185;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 36);
      ctx.clip();
      ctx.drawImage(logo, x, y, size, size);
      ctx.restore();

      ctx.textAlign = "center";
      ctx.fillStyle = "#F4F4F6";
      ctx.font = "700 28px system-ui, sans-serif";
      ctx.fillText("BESTRYFUL SOFT", 256, 430);

      ctx.fillStyle = "#9499A6";
      ctx.font = "500 13px monospace";
      ctx.fillText("BUILD  •  INNOVATE  •  GROW", 256, 466);

      ctx.fillStyle = "#3B82F6";
      ctx.font = "500 13px monospace";
      ctx.fillText("AMANAT AL ASIMAH · YEMEN", 256, 615);

      setBackCardUrl(canvas.toDataURL("image/png"));
    };
    logo.src = "/bestryful-logo.png";
    return () => {
      active = false;
    };
  }, []);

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

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525660] sm:text-lg dark:text-[#9499A6]">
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

            
          </div>
        </div>

        {/* 3D WebGL Lanyard Badge (lazy-loaded near viewport for fast boot) */}
        <div className="lg:col-span-5">
          <div
            ref={lanyardHostRef}
            className="relative h-[400px] w-full overflow-hidden sm:h-[490px]"
          >
            {showLanyard && (
              <Suspense fallback={<div className="h-full w-full" />}>
                <Lanyard
                  frontImage="/images/myImage.png"
                  backImage={backCardUrl || "/bestryful-logo.png"}
                  imageFit="cover"
                  cardColor={theme === "dark" ? "#131724" : "#E6E4DC"}
                  finish="holographic"
                  strapColor={theme === "dark" ? "#0E1118" : "#1E293B"}
                  metal="silver"
                  size={0.52}
                  strapLength={0.52}
                  intro
                />
              </Suspense>
            )}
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

            <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-[#525660] dark:text-[#9499A6]">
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

      {/* Curriculum Vitae (PDF) — directly above Contact */}
      <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl border border-black/10 bg-white/85 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8 dark:border-white/10 dark:bg-[#0F1014]/85">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]">
            <FilePdf size={24} weight="duotone" />
          </span>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3B82F6]">
              {t({ en: "Curriculum Vitae · PDF", ar: "السيرة الذاتية · PDF" })}
            </p>
            <h3 className="font-serif-editorial mt-1 text-2xl text-[#111215] sm:text-3xl dark:text-white">
              {t({ en: "Download or preview my full CV", ar: "استعرض أو حمّل السيرة الذاتية الكاملة" })}
            </h3>
            <p className="mt-1.5 text-base leading-relaxed text-[#525660] dark:text-[#9499A6]">
              {t({
                en: "Complete engineering experience, education, and clickable live project links.",
                ar: "ملخص الخبرات الهندسية، التعليم الجامعي، وروابط المشاريع المباشرة في ملف واحد.",
              })}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
          <a
            href="/images/cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-medium text-[#111215] transition-colors hover:border-[#3B82F6] dark:border-white/15 dark:bg-white/5 dark:text-[#F4F4F6]"
          >
            <span>{t({ en: "Preview PDF", ar: "معاينة السيرة" })}</span>
            <ArrowUpRight size={15} />
          </a>

          <a
            href="/images/cv.pdf"
            download="Mansoor-Al-emad-CV.pdf"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3B82F6] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
          >
            <DownloadSimple size={16} weight="bold" />
            <span>{t({ en: "Download CV", ar: "تحميل PDF" })}</span>
          </a>
        </div>
      </div>
    </section>
  );
}// src/sections/About.jsx
