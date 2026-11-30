import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const isRTL = lang === "ar";

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = isRTL ? "rtl" : "ltr";
  }, [lang, isRTL]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (value) => {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[lang] ?? value.en ?? "";
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, isRTL, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}// src/context/LanguageContext.jsx
