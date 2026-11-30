"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { SECTION_IDS } from "@/data/translations";
import { kindergarten } from "@/data/kindergarten";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection } from "@/lib/scroll";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import { ButtonLink } from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";

export default function Header() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [headerH, setHeaderH] = useState(72);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS, headerH);

  // Реальная высота шапки → CSS-переменная --header-h (scroll-padding-top / scroll-margin-top).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      setHeaderH(h);
      document.documentElement.style.setProperty("--header-h", `${h}px`);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (menuOpen) {
      // Сначала снимаем блокировку прокрутки, затем плавно скроллим
      setMenuOpen(false);
      window.setTimeout(() => scrollToSection(id), 40);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:shadow-lg"
      >
        {t.header.mainNav}
      </a>
      <header
        ref={ref}
        className={`fixed inset-x-0 top-0 z-50 pt-[var(--safe-top)] transition-[background-color,box-shadow] duration-300 ${
          scrolled || menuOpen
            ? "bg-cream shadow-[0_6px_24px_-12px_rgba(36,52,83,0.25)]"
            : "bg-cream/0"
        }`}
        style={{ paddingRight: "var(--scrollbar-comp, 0px)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 pl-[max(1rem,var(--safe-left))] pr-[max(1rem,var(--safe-right))] sm:h-[4.5rem] sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={(e) => go(e, "top")}
            aria-label={t.header.home}
            className="-m-1 rounded-2xl p-1 transition-transform duration-200 hover:scale-[1.03] active:scale-95"
          >
            <Logo />
          </a>

          <nav aria-label={t.header.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {SECTION_IDS.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative flex h-11 items-center rounded-full px-3.5 text-[0.93rem] font-bold transition-colors duration-200 ${
                        isActive ? "text-brand" : "text-ink/80 hover:text-brand"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full bg-brand/10"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      {t.nav[id]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden min-[360px]:flex">
              <LanguageSwitcher id="header" />
            </div>
            <div className="hidden sm:flex">
            <ButtonLink
              href={kindergarten.whatsappHref}
              external
              variant="whatsapp"
              size="sm"
              aria-label={t.header.whatsappAria}
              icon={<WhatsAppIcon size={20} />}
            >
              {t.header.whatsapp}
            </ButtonLink>
            </div>
            <MobileMenu open={menuOpen} setOpen={setMenuOpen} active={active} onNavigate={go} />
          </div>
        </div>
      </header>
    </>
  );
}
