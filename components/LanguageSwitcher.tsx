"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { LANGS } from "@/data/translations";

type Props = { id: string; size?: "md" | "lg"; className?: string };

/** Переключатель KZ/RU. Язык меняется только по нажатию — без перезагрузки и прокрутки. */
export default function LanguageSwitcher({ id, size = "md", className = "" }: Props) {
  const { lang, setLang, t } = useLanguage();
  const h = size === "lg" ? "h-12 min-w-14 text-base" : "h-11 min-w-12 text-sm";
  return (
    <div
      role="group"
      aria-label={t.header.language}
      className={`relative inline-flex items-center rounded-full bg-white p-1 ring-2 ring-ink/10 ${className}`}
    >
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            aria-label={l.full}
            onClick={() => setLang(l.code)}
            className={`relative z-10 rounded-full px-3 font-extrabold transition-colors duration-200 ${h} ${
              active ? "text-white" : "text-ink/70 hover:text-brand"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-thumb-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 520, damping: 34 }}
              />
            )}
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
