"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SECTION_IDS } from "@/data/translations";
import { kindergarten } from "@/data/kindergarten";
import { useScrollLock } from "@/hooks/useScrollLock";
import LanguageSwitcher from "./LanguageSwitcher";
import { ButtonLink } from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Star, Cloud } from "./Decorations";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  active: string | null;
  onNavigate: (e: React.MouseEvent, id: string) => void;
};

const dots = ["bg-brand", "bg-coral", "bg-sun", "bg-mint", "bg-lilac", "bg-brand", "bg-coral"];

export default function MobileMenu({ open, setOpen, active, onNavigate }: Props) {
  const { t } = useLanguage();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  // Escape, фокус внутри меню и возврат фокуса на кнопку
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("a, button");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus({ preventScroll: true });
      }
      if (e.key === "Tab" && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>("a, button"));
        const all = [buttonRef.current!, ...items];
        const idx = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          all[all.length - 1].focus();
        } else if (!e.shiftKey && idx === all.length - 1) {
          e.preventDefault();
          all[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // Закрываем меню, если окно стало широким
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setOpen]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.header.menuClose : t.header.menuOpen}
        className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-[0_4px_0_0_#1d41b3] transition-transform duration-150 active:translate-y-0.5 active:scale-95 xl:hidden"
      >
        <span className="relative block h-4 w-5" aria-hidden="true">
          <motion.span
            className="absolute left-0 top-0 h-[2.5px] w-5 rounded-full bg-white"
            animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
          <motion.span
            className="absolute left-0 top-[7px] h-[2.5px] w-5 rounded-full bg-sun"
            animate={open ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.18 }}
          />
          <motion.span
            className="absolute left-0 top-[14px] h-[2.5px] w-5 rounded-full bg-white"
            animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 top-[var(--header-h)] z-40 bg-ink/35 xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t.header.mainNav}
              className="fixed inset-x-3 top-[calc(var(--header-h)+0.5rem)] z-50 max-h-[calc(100svh-var(--header-h)-1rem-var(--safe-bottom))] overflow-y-auto overscroll-contain rounded-[2rem] bg-cream p-4 shadow-[0_24px_60px_-20px_rgba(36,52,83,0.45)] sm:left-auto sm:right-6 sm:w-[24rem] xl:hidden"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.16 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              style={{ transformOrigin: "top right" }}
            >
              <Cloud className="absolute -right-4 top-3 w-20 opacity-90" color="#EAF5FF" />
              <Star className="absolute right-6 top-14 w-4 animate-twinkle" />
              <nav aria-label={t.header.mainNav} className="relative">
                <ul className="grid gap-1">
                  {SECTION_IDS.map((id, i) => {
                    const isActive = active === id;
                    return (
                      <motion.li
                        key={id}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.03 * i + 0.05, type: "spring", stiffness: 380, damping: 30 }}
                      >
                        <a
                          href={`#${id}`}
                          onClick={(e) => onNavigate(e, id)}
                          aria-current={isActive ? "true" : undefined}
                          className={`flex min-h-13 items-center gap-3 rounded-2xl px-4 text-lg font-extrabold transition-colors active:scale-[0.98] ${
                            isActive ? "bg-brand text-white" : "text-ink hover:bg-sky"
                          }`}
                        >
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${isActive ? "bg-sun" : dots[i]}`}
                            aria-hidden="true"
                          />
                          {t.nav[id]}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="relative mt-4 grid gap-3 border-t-2 border-dashed border-ink/10 pt-4">
                <LanguageSwitcher id="mobile" size="lg" className="w-full justify-center [&>button]:flex-1" />
                <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
                  <ButtonLink
                    href={kindergarten.whatsappHref}
                    external
                    variant="whatsapp"
                    size="lg"
                    icon={<WhatsAppIcon size={22} />}
                    aria-label={t.header.whatsappAria}
                  >
                    {t.header.whatsapp}
                  </ButtonLink>
                  <ButtonLink
                    href={kindergarten.phoneHref}
                    variant="outline"
                    size="lg"
                    icon={<Phone size={20} aria-hidden="true" />}
                  >
                    {t.contacts.call}
                  </ButtonLink>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
