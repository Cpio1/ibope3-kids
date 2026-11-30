"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { kindergarten } from "@/data/kindergarten";
import { scrollToSection } from "@/lib/scroll";
import Logo from "./Logo";
import { ButtonLink } from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Star, Wave } from "./Decorations";

export default function Footer() {
  const { t } = useLanguage();
  // Год определяется в браузере, чтобы статическая сборка не «застывала» на годе сборки.
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative bg-ink text-white">
      <Wave fill="#243453" className="absolute -top-[23px] left-0 sm:-top-[39px]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-[calc(1.5rem+var(--safe-bottom))] pt-10 sm:px-6 lg:px-8">
        <Star className="absolute right-[8%] top-6 w-4 animate-twinkle" />
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1fr_1.4fr_auto] lg:items-center">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("top");
              }}
              aria-label={t.header.home}
              className="focus-light inline-block rounded-2xl"
            >
              <Logo tone="light" />
            </a>
            <p className="mt-3 font-bold text-white/80">{t.legalName}</p>
          </div>

          <ul className="grid gap-2.5 text-[0.95rem] text-white/85 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            <li className="flex items-start gap-2.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-coral" aria-hidden="true" />
              {t.address}
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={18} className="mt-0.5 shrink-0 text-sun" aria-hidden="true" />
              <a href={kindergarten.phoneHref} className="focus-light rounded font-bold hover:text-sun">
                {kindergarten.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={18} className="mt-0.5 shrink-0 text-mint" aria-hidden="true" />
              <span>
                {t.footer.hours}
                <span className="block text-white/60">{t.contacts.schedule}</span>
              </span>
            </li>
          </ul>

          <ButtonLink
            href={kindergarten.whatsappHref}
            external
            variant="whatsapp"
            icon={<WhatsAppIcon size={20} />}
            className="focus-light justify-self-start"
          >
            {t.contacts.whatsapp}
          </ButtonLink>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-sm text-white/60">
          © {year} {t.legalName}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
