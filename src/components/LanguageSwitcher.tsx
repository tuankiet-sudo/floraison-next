"use client";
import { useTranslation, Locale } from "@/i18n/LanguageContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
      <button 
        onClick={() => setLocale("vi")}
        className={`transition-colors py-1 ${locale === "vi" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
      >
        VI
      </button>
      <span className="text-muted-foreground/30">|</span>
      <button 
        onClick={() => setLocale("en")}
        className={`transition-colors py-1 ${locale === "en" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
      >
        EN
      </button>
    </div>
  );
}
