"use client";

import { FileText, MessageCircleQuestion } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { kindergarten } from "@/data/kindergarten";
import { assetPath } from "@/lib/assetPath";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { Sparkle, Star, Wave } from "./Decorations";

/* ---------- иллюстрации продуктов и посуды (не меню, а образы) ---------- */
function Apple() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path d="M24 14c-4-3-14-3-16 7-2 9 4 21 10 21 3 0 4-1 6-1s3 1 6 1c6 0 12-12 10-21-2-10-12-10-16-7z" fill="#FF786F" />
      <path d="M24 14c0-4 1-7 4-9" stroke="#8A5A3B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M26 10c4-4 9-3 10-2-2 4-7 5-10 2z" fill="#4CC9A0" />
      <ellipse cx="15" cy="22" rx="2.6" ry="4.4" fill="#fff" opacity=".5" transform="rotate(20 15 22)" />
    </svg>
  );
}
function Porridge() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path d="M34 8l-7 16" stroke="#C98A5B" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="24" cy="24" rx="18" ry="5" fill="#FFF3C4" />
      <path d="M6 24h36c0 10-8 17-18 17S6 34 6 24z" fill="#3264F5" />
      <path d="M12 31h24" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 5" />
      <circle cx="19" cy="22.5" r="2" fill="#FF786F" />
      <circle cx="27" cy="23" r="1.8" fill="#9B7BF2" />
    </svg>
  );
}
function Veggies() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path d="M10 38c4-10 12-20 20-24 3 2 4 5 3 8-6 6-14 12-23 16z" fill="#FF9A3D" />
      <path d="M16 31l3 2M21 26l3 2M26 21l3 2" stroke="#E07B22" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M30 14c0-4 2-7 5-8M31 15c3-2 7-2 9 0M32 17c4 0 6 2 7 5" stroke="#4CC9A0" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="35" cy="34" r="5" fill="#3FB68E" />
      <circle cx="40" cy="31" r="4" fill="#4CC9A0" />
      <circle cx="38" cy="37" r="4" fill="#4CC9A0" />
      <path d="M36 38v5" stroke="#3FB68E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
function Milk() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path d="M17 6h14v5l4 6v23a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V17l4-6z" fill="#fff" stroke="#BFD6FF" strokeWidth="2" />
      <rect x="16" y="4" width="16" height="4" rx="2" fill="#3264F5" />
      <path d="M13 24h22v9H13z" fill="#3264F5" />
      <circle cx="24" cy="28.5" r="2.6" fill="#FFD54A" />
    </svg>
  );
}
function Cup() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path d="M33 20h3a5 5 0 0 1 0 10h-3" stroke="#FF786F" strokeWidth="3" fill="none" />
      <path d="M9 16h26l-2 20a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z" fill="#FF786F" />
      <path d="M11 22h22" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.5 5" />
      <path d="M17 6q-2 3 0 5t0 5M24 5q-2 3 0 5t0 5" stroke="#9FB3D6" strokeWidth="2" strokeLinecap="round" fill="none" />
      <ellipse cx="22" cy="42" rx="15" ry="2.6" fill="#243453" opacity=".1" />
    </svg>
  );
}

const meals = [
  { Icon: Apple, bg: "bg-coral-soft", ring: "ring-coral/30", pos: "lg:left-[2%] lg:top-[38%]" },
  { Icon: Porridge, bg: "bg-sky", ring: "ring-brand/25", pos: "lg:left-[14%] lg:top-[4%]" },
  { Icon: Veggies, bg: "bg-mint-soft", ring: "ring-mint/40", pos: "lg:left-1/2 lg:-translate-x-1/2 lg:-top-[6%]" },
  { Icon: Milk, bg: "bg-lilac-soft", ring: "ring-lilac/30", pos: "lg:right-[14%] lg:top-[4%]" },
  { Icon: Cup, bg: "bg-white", ring: "ring-sun", pos: "lg:right-[2%] lg:top-[38%]" },
];

function Plate() {
  return (
    <svg viewBox="-30 0 280 220" className="h-full w-full" aria-hidden="true">
      <circle cx="110" cy="114" r="100" fill="#243453" opacity=".06" />
      <circle cx="110" cy="106" r="100" fill="#fff" />
      <circle cx="110" cy="106" r="76" fill="#FFFCF2" stroke="#FFE7A3" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <text x="110" y="124" textAnchor="middle" fontSize="64" fontWeight="900" fill="#3264F5" fontFamily="inherit">5</text>
      <path d="M86 140q24 14 48 0" stroke="#FF786F" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* ложка и вилка */}
      <g transform="translate(-6 0)">
        <ellipse cx="0" cy="70" rx="9" ry="13" fill="#9FB3D6" />
        <rect x="-3" y="80" width="6" height="64" rx="3" fill="#9FB3D6" />
      </g>
      <g transform="translate(226 0)" fill="#9FB3D6">
        <rect x="-10" y="56" width="4" height="24" rx="2" />
        <rect x="-2" y="56" width="4" height="24" rx="2" />
        <rect x="6" y="56" width="4" height="24" rx="2" />
        <rect x="-10" y="76" width="20" height="10" rx="5" />
        <rect x="-3" y="82" width="6" height="62" rx="3" />
      </g>
    </svg>
  );
}

export default function Nutrition() {
  const { t } = useLanguage();
  const menuHref = kindergarten.menuUrl ? assetPath(kindergarten.menuUrl) : "";

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative bg-sun-soft">
      <Wave fill="#FFF3C4" className="absolute -top-[23px] left-0 sm:-top-[39px]" />
      <div className="screen-section relative mx-auto flex max-w-7xl items-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-12">
        <Star className="absolute left-[44%] top-12 hidden w-5 animate-twinkle lg:block" color="#FF786F" />
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal>
            <SectionTitle id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} eyebrowColor="sun" />
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
              {t.nutrition.text}
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
              {menuHref ? (
                <ButtonLink href={menuHref} external variant="primary" icon={<FileText size={20} aria-hidden="true" />}>
                  {t.nutrition.menuOpen}
                </ButtonLink>
              ) : null}
              <ButtonLink
                href={kindergarten.whatsappHref}
                external
                variant={menuHref ? "outline" : "primary"}
                icon={<MessageCircleQuestion size={20} aria-hidden="true" />}
              >
                {t.nutrition.menuAsk}
              </ButtonLink>
            </div>
            {!menuHref && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-semibold text-ink-soft">
                <Sparkle className="w-3" color="#FF786F" />
                {t.nutrition.menuSoon}
              </p>
            )}
          </Reveal>

          <Reveal delay={0.1} className="relative mx-auto w-full max-w-[34rem]">
            <div className="relative lg:aspect-[1/0.78]">
              {/* тарелка */}
              <div className="mx-auto w-[58%] max-w-[15rem] lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[48%] lg:max-w-none lg:-translate-x-1/2">
                <Plate />
              </div>

              {/* пять приёмов пищи */}
              <ol aria-label={t.nutrition.mealsAria} className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-4 lg:mt-0 lg:block">
                {meals.map(({ Icon, bg, ring, pos }, i) => (
                  <li
                    key={i}
                    className={`group flex w-[28%] max-w-[7rem] flex-col items-center gap-2 min-[400px]:w-[17%] lg:absolute lg:w-[7.25rem] lg:max-w-none ${pos}`}
                  >
                    <span
                      className={`relative grid aspect-square w-full max-w-[5.5rem] place-items-center rounded-[38%_62%_55%_45%/50%_45%_55%_50%] p-3.5 ring-4 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1.5 group-hover:rotate-6 lg:max-w-[6.25rem] ${bg} ${ring}`}
                    >
                      <span className="motion-desktop block h-full w-full animate-float" style={{ animationDelay: `${-i * 1.1}s` }}>
                        <Icon />
                      </span>
                      <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-black text-white">
                        {i + 1}
                      </span>
                    </span>
                    <span className="text-center text-[0.8rem] font-extrabold leading-tight text-ink sm:text-sm">
                      {t.nutrition.meals[i]}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-4 text-center text-xs font-semibold text-ink-soft/80 lg:mt-2">{t.nutrition.illustrationNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
