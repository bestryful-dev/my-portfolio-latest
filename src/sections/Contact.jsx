import { useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowCounterClockwise,
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  Globe,
  MapPin,
  PaperPlaneTilt,
  Scissors,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { PROFILE } from "../data/portfolioData";
import BorderGlow from "../components/ui/BorderGlow";

const SCOPES = [
  { id: "ecommerce", label: { en: "Custom E-Commerce", ar: "متجر إلكتروني مخصص" } },
  { id: "realtime", label: { en: "Real-Time Socket.IO App", ar: "تطبيق تفاعل لحظي" } },
  { id: "instant-web", label: { en: "Instant-Speed Website", ar: "موقع فائق السرعة" } },
  { id: "launch", label: { en: "Domains, Hosting & Logo", ar: "نطاق، استضافة وشعار" } },
  { id: "video", label: { en: "Promotional Video Ad", ar: "فيديو إعلاني" } },
];

export default function Contact() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();

  const [ticketTorn, setTicketTorn] = useState(false);
  const [name, setName] = useState("");
  const [selectedScopes, setSelectedScopes] = useState(["ecommerce"]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [waHint, setWaHint] = useState(false);

  const openWithConfetti = () => {
    setTicketTorn(true);
    if (!reduceMotion) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#3B82F6", "#60A5FA", "#F4F4F6", "#818CF8"],
      });
    }
  };

  const toggleScope = (id) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const scopeLabels = SCOPES.filter((s) => selectedScopes.includes(s.id))
      .map((s) => s.label.en)
      .join(", ");

    const subject = encodeURIComponent(
      name
        ? `Project inquiry from ${name} — Bestryful Soft`
        : "Project inquiry — Bestryful Soft"
    );
    const body = encodeURIComponent(
      `Scope: ${scopeLabels || "General Inquiry"}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.links.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsApp = () => {
    if (!message.trim()) {
      setWaHint(true);
      document.getElementById("contact-message")?.focus();
      return;
    }
    setWaHint(false);
    const scopeLabels = SCOPES.filter((s) => selectedScopes.includes(s.id))
      .map((s) => s.label.en)
      .join(", ");

    const lines = [
      name ? `Name: ${name}` : null,
      `Scope: ${scopeLabels || "General Inquiry"}`,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    const url = `https://wa.me/${PROFILE.links.whatsapp}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const topItems = [
    "BESTRYFUL SOFT",
    "BUILD • INNOVATE • GROW",
    "INSTANT-SPEED ENGINEERING",
  ];
  const bottomItems = [
    "NEXT.JS",
    "REACT",
    "NODE.JS",
    "PHP",
    "SQL",
    "MONGODB",
    "SOCKET.IO",
  ];

  return (
    <footer id="contact" className="pt-12">
      {/* Dual Opposing Kinetic Marquee with Smooth Edge Fade */}
      <div
        dir="ltr"
        className="mx-auto max-w-6xl overflow-hidden border-y border-black/10 py-5 [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)] dark:border-white/10"
      >
        <motion.div
          animate={reduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 26 }}
          className="flex w-max items-center whitespace-nowrap font-serif-editorial text-2xl tracking-tight text-[#111215]/85 sm:text-4xl dark:text-white/85"
        >
          {[...topItems, ...topItems].map((phrase, idx) => (
            <span key={idx} className="inline-flex items-center">
              <span className="px-6">{phrase}</span>
              <span className="text-base text-[#3B82F6]">✦</span>
            </span>
          ))}
        </motion.div>

        <motion.div
          animate={reduceMotion ? {} : { x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 28 }}
          className="mt-2.5 flex w-max items-center whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]"
        >
          {[...bottomItems, ...bottomItems].map((tech, idx) => (
            <span key={idx} className="inline-flex items-center">
              <span className="px-5">{tech}</span>
              <span className="opacity-40">·</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20">
        {/* Structural Chapter Divider */}
        <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
          <span>05</span>
          <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
          <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
          <span>{t({ en: "Collaborate", ar: "تواصل للعمل" })}</span>
        </div>

        {/* Centered Editorial Headline */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif-editorial text-4xl tracking-tight text-[#111215] sm:text-6xl dark:text-white">
            {t({ en: "Let's build your next ", ar: "لنبنِ مشروعك " })}
            <span className="italic text-[#3B82F6]">
              {t({ en: "digital product", ar: "الرقمي القادم" })}
            </span>
            {t({ en: " together.", ar: " معاً." })}
          </h2>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#525660] dark:text-[#9499A6]">
            {t({
              en: "Drag & tear the stub to send a direct message",
              ar: "اسحب واقطع التذكرة لإرسال رسالة مباشرة",
            })}
          </p>
        </div>

        {/* Interactive Tearable Ticket <-> Inquiry Card */}
        <div className="mx-auto mt-10 max-w-4xl">
          <AnimatePresence mode="wait">
            {!ticketTorn ? (
              <motion.div
                key="ticket"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                {/* Perforated Studio Ticket wrapped in BorderGlow */}
                <BorderGlow
                  backgroundColor={theme === "dark" ? "#0F1014" : "#FFFFFF"}
                  borderRadius={24}
                  glowColor="217 91 60"
                  colors={["#3B82F6", "#60A5FA", "#818CF8"]}
                  glowRadius={36}
                  glowIntensity={0.95}
                >
                  <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-transparent via-transparent to-[#3B82F6]/[0.06] md:grid-cols-12">
                    {/* Main Pass */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#525660] dark:text-[#9499A6]">
                        <span>BESTRYFUL · PROJECT PASS</span>
                        <span>AMANAT AL ASIMAH</span>
                      </div>

                      <div className="my-8">
                        <h3 className="font-serif-editorial text-3xl text-[#111215] sm:text-4xl dark:text-white">
                          {t(PROFILE.name)}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#525660] dark:text-[#9499A6]">
                          {t(PROFILE.role)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 font-mono text-[11px] text-[#525660] dark:border-white/10 dark:text-[#9499A6]">
                        <span>{PROFILE.links.email}</span>
                        <span>{t(PROFILE.brand.motto)}</span>
                      </div>
                    </div>

                    {/* Draggable / Tearable Perforated Stub with Cut-Out Notches */}
                    <motion.div
                      drag={reduceMotion ? false : "y"}
                      dragConstraints={{ top: -12, bottom: 120 }}
                      dragElastic={0.28}
                      dragSnapToOrigin
                      whileDrag={{ rotate: 4, scale: 0.98 }}
                      onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.y) > 45) {
                          openWithConfetti();
                        }
                      }}
                      className="relative flex cursor-grab flex-col items-center justify-between border-t border-dashed border-black/25 bg-black/[0.03] p-6 text-center active:cursor-grabbing md:col-span-4 md:border-s md:border-t-0 dark:border-white/25 dark:bg-white/[0.03]"
                    >
                      {/* Top & Bottom Ticket Punch-Out Notches (desktop tear line) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 start-[-13px] hidden h-6 w-6 rounded-full border border-black/10 bg-[#F4F3EF] md:block dark:border-white/10 dark:bg-[#070709]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-3 start-[-13px] hidden h-6 w-6 rounded-full border border-black/10 bg-[#F4F3EF] md:block dark:border-white/10 dark:bg-[#070709]"
                      />

                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
                        ADMIT ONE
                      </span>

                      <div className="my-5 flex flex-col items-center gap-2">
                        <Scissors size={24} className="text-[#3B82F6]" />
                        <p className="font-mono text-[11px] text-[#525660] dark:text-[#9499A6]">
                          {t({
                            en: "Drag stub down or tap below to tear",
                            ar: "اسحب الجزء للأسفل أو اضغط للقطع",
                          })}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={openWithConfetti}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#111215] px-4 text-xs font-medium text-white transition-transform hover:scale-[1.02] dark:bg-white dark:text-[#070709]"
                      >
                        {t({ en: "Tear & Open Form", ar: "اقطع وافتح النموذج" })}
                      </button>
                    </motion.div>
                  </div>
                </BorderGlow>

                {/* Quick fallback action pills */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white/80 px-4 text-xs font-medium text-[#111215] dark:border-white/15 dark:bg-[#0F1014]/80 dark:text-[#F4F4F6]"
                  >
                    {copied ? (
                      <Check size={15} className="text-[#3B82F6]" />
                    ) : (
                      <Copy size={15} />
                    )}
                    <span>{PROFILE.links.email}</span>
                  </button>

                  <button
                    type="button"
                    onClick={openWithConfetti}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3B82F6] px-5 text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
                  >
                    <EnvelopeSimple size={15} />
                    <span>{t({ en: "Open Message Form", ar: "كتابة رسالة" })}</span>
                  </button>

                  <a
                    href={`https://wa.me/${PROFILE.links.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                  >
                    <WhatsappLogo size={16} weight="fill" />
                    <span dir="ltr">{PROFILE.links.whatsappDisplay}</span>
                  </a>
                </div>
              </motion.div>
            ) : (
              /* Unlocked Interactive Inquiry Card */
              <motion.div
                key="form"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid gap-8 rounded-3xl border border-black/10 bg-white/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:grid-cols-12 dark:border-white/10 dark:bg-[#0F1014]/95"
              >
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                      {t({ en: "Direct Inquiry", ar: "استفسار مباشر" })}
                    </p>
                    <h3 className="font-serif-editorial mt-2 text-3xl text-[#111215] dark:text-white">
                      {t({ en: "Start a conversation.", ar: "ابدأ محادثة عمل." })}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#525660] dark:text-[#9499A6]">
                      {t({
                        en: "Available for custom stores, real-time Socket.IO platforms, instant-speed bilingual sites, domains, hosting, and video ads.",
                        ar: "متاح لتطوير المتاجر المخصصة، تطبيقات التفاعل اللحظي، المواقع السريعة، النطاقات والاستضافة، والفيديوهات الإعلانية.",
                      })}
                    </p>

                    <div className="mt-6 space-y-2.5 text-xs text-[#525660] dark:text-[#9499A6]">
                      <div className="flex items-center gap-2">
                        <MapPin size={15} className="text-[#3B82F6]" />
                        <span>{t(PROFILE.location)}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <a
                          href={PROFILE.links.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-black/10 px-3.5 text-[#111215] hover:border-[#3B82F6] dark:border-white/10 dark:text-white"
                        >
                          <Globe size={14} className="text-[#3B82F6]" />
                          <span>Bestryful Soft</span>
                          <ArrowUpRight size={12} />
                        </a>

                        <a
                          href={`https://wa.me/${PROFILE.links.whatsapp}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400"
                        >
                          <WhatsappLogo size={15} weight="fill" />
                          <span dir="ltr">{PROFILE.links.whatsappDisplay}</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTicketTorn(false)}
                    className="mt-8 inline-flex min-h-[44px] w-fit items-center gap-1.5 font-mono text-xs text-[#525660] transition-colors hover:text-[#3B82F6] dark:text-[#9499A6]"
                  >
                    <ArrowCounterClockwise size={14} />
                    <span>{t({ en: "Restore Ticket", ar: "إعادة عرض التذكرة" })}</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#525660] dark:text-[#9499A6]"
                    >
                      {t({ en: "Your Name", ar: "الاسم" })}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t({ en: "Name or Company", ar: "الاسم أو الشركة" })}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-black/10 bg-black/[0.02] px-4 py-2 text-sm text-[#111215] focus:border-[#3B82F6] focus:outline-none dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
                    />
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#525660] dark:text-[#9499A6]">
                      {t({ en: "Project Scope", ar: "نطاق المشروع" })}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SCOPES.map((scope) => {
                        const active = selectedScopes.includes(scope.id);
                        return (
                          <button
                            key={scope.id}
                            type="button"
                            onClick={() => toggleScope(scope.id)}
                            className={`min-h-[38px] rounded-full border px-3.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#3B82F6] bg-[#3B82F6] text-white"
                                : "border-black/10 bg-transparent text-[#525660] hover:text-[#111215] dark:border-white/10 dark:text-[#9499A6] dark:hover:text-white"
                            }`}
                          >
                            {t(scope.label)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#525660] dark:text-[#9499A6]"
                    >
                      {t({ en: "Message", ar: "تفاصيل المشروع" })}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (waHint) setWaHint(false);
                      }}
                      placeholder={t({
                        en: "Share what you want to build, timeline, or goals...",
                        ar: "اكتب تفاصيل المشروع أو الأهداف المطلوبة...",
                      })}
                      className="mt-1.5 w-full rounded-xl border border-black/10 bg-black/[0.02] px-4 py-3 text-sm text-[#111215] focus:border-[#3B82F6] focus:outline-none dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
                    />
                    {waHint && (
                      <p className="mt-1.5 text-xs text-amber-500">
                        {t({
                          en: "Enter your project details above before sending via WhatsApp.",
                          ar: "يرجى كتابة تفاصيل المشروع أولاً قبل الإرسال عبر واتساب.",
                        })}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#111215] px-6 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.01] sm:w-auto dark:bg-white dark:text-[#070709]"
                    >
                      <PaperPlaneTilt size={16} />
                      <span>{t({ en: "Send via Email", ar: "إرسال عبر البريد" })}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-[#070709] transition-transform hover:scale-[1.01] sm:w-auto"
                    >
                      <WhatsappLogo size={18} weight="fill" />
                      <span>{t({ en: "Send via WhatsApp", ar: "إرسال عبر واتساب" })}</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-black/10 pt-6 font-mono text-[11px] text-[#525660] sm:flex-row dark:border-white/10 dark:text-[#9499A6]">
          <p>
            © {new Date().getFullYear()} {PROFILE.brand.name} — {t(PROFILE.name)}
          </p>
          <p>{t(PROFILE.brand.motto)}</p>
        </div>
      </div>
    </footer>
  );
}// src/sections/Contact.jsx
