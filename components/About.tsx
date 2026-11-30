"use client";

import { Baby, CalendarClock, Languages, Palette, Puzzle, UtensilsCrossed } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { kindergarten } from "@/data/kindergarten";
import { assetPath } from "@/lib/assetPath";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { Cloud, Flower, Sparkle, Squiggle, Star, Wave } from "./Decorations";

const features = [
  { icon: Languages, bg: "bg-white", icon_bg: "bg-brand text-white", shape: "rounded-[1.6rem_1.6rem_1.6rem_0.6rem]" },
  { icon: Palette, bg: "bg-white", icon_bg: "bg-coral text-white", shape: "rounded-[1.6rem_0.6rem_1.6rem_1.6rem]" },
  { icon: Puzzle, bg: "bg-white", icon_bg: "bg-sun text-ink", shape: "rounded-[0.6rem_1.6rem_1.6rem_1.6rem]" },
  { icon: UtensilsCrossed, bg: "bg-white", icon_bg: "bg-mint text-white", shape: "rounded-[1.6rem_1.6rem_0.6rem_1.6rem]" },
  { icon: Baby, bg: "bg-white", icon_bg: "bg-lilac text-white", shape: "rounded-[1.6rem_0.6rem_1.6rem_1.6rem]" },
  { icon: CalendarClock, bg: "bg-white", icon_bg: "bg-brand text-white", shape: "rounded-[1.6rem_1.6rem_1.6rem_0.6rem]" },
];

/** Декоративная иллюстрация здания — заменяется реальным фото через kindergarten.aboutPhoto. */
function HouseIllustration() {
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="340" fill="#DDEEFF" />
      <circle cx="330" cy="62" r="26" fill="#FFD54A" />
      <path d="M40 80c0-12 10-20 22-20 4-10 14-16 24-16 14 0 24 10 25 22 10 0 18 7 18 16H40z" fill="#fff" />
      <path d="M0 270c60-22 130-26 200-12s140 12 200-6v88H0z" fill="#4CC9A0" />
      {/* здание */}
      <rect x="92" y="150" width="216" height="130" rx="14" fill="#FFFCF2" />
      <path d="M78 158L200 82l122 76z" fill="#FF786F" stroke="#FF786F" strokeWidth="14" strokeLinejoin="round" />
      <circle cx="200" cy="128" r="16" fill="#FFFCF2" />
      <path d="M200 118v20M190 128h20" stroke="#3264F5" strokeWidth="5" strokeLinecap="round" />
      <rect x="116" y="180" width="44" height="40" rx="10" fill="#3264F5" />
      <rect x="240" y="180" width="44" height="40" rx="10" fill="#3264F5" />
      <path d="M138 180v40M116 200h44M262 180v40M240 200h44" stroke="#FFFCF2" strokeWidth="4" />
      <path d="M178 280v-50a22 22 0 0 1 44 0v50z" fill="#FFD54A" />
      <circle cx="212" cy="256" r="3.5" fill="#243453" />
      {/* флажки */}
      <path d="M92 150q108 30 216 0" stroke="#243453" strokeOpacity=".25" strokeWidth="2" fill="none" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 108 + i * 30;
        const y = 150 + Math.sin(((i + 0.5) / 7) * Math.PI) * 20;
        const c = ["#3264F5", "#FFD54A", "#FF786F", "#4CC9A0"][i % 4];
        return <path key={i} d={`M${x - 8} ${y}h16l-8 13z`} fill={c} />;
      })}
      {/* деревья */}
      <rect x="44" y="230" width="8" height="40" rx="4" fill="#B07A52" />
      <circle cx="48" cy="222" r="24" fill="#3FB68E" />
      <rect x="346" y="236" width="8" height="36" rx="4" fill="#B07A52" />
      <circle cx="350" cy="228" r="20" fill="#3FB68E" />
    </svg>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-sky">
      <Wave fill="#EAF5FF" className="absolute -top-[23px] left-0 sm:-top-[39px]" />
      <div className="screen-section relative mx-auto flex max-w-7xl items-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-12">
        <Star className="absolute right-[6%] top-10 w-5 animate-twinkle" />
        <Flower className="absolute bottom-8 left-[3%] hidden w-7 animate-sway sm:block" color="#FFD54A" />

        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* фото / иллюстрация */}
          <Reveal className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none">
            <div className="relative">
              <div className="absolute -inset-3 -rotate-3 rounded-[3rem_3rem_3rem_1rem] border-[3px] border-dashed border-brand/30" aria-hidden="true" />
              <div className="relative aspect-[400/340] overflow-hidden rounded-[2.75rem_2.75rem_2.75rem_0.9rem] bg-white shadow-[0_14px_0_-6px_rgba(50,100,245,0.18)]">
                {kindergarten.aboutPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetPath(kindergarten.aboutPhoto)}
                    alt={t.about.photoAlt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={680}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div role="img" aria-label={t.about.photoAlt} className="h-full w-full">
                    <HouseIllustration />
                  </div>
                )}
              </div>
              <Cloud className="motion-desktop absolute -right-6 -top-6 w-24 animate-drift sm:w-28" />
              <div className="absolute -bottom-5 right-6 flex rotate-3 items-center gap-2 rounded-2xl bg-sun px-4 py-2.5 text-sm font-black text-ink shadow-[0_5px_0_0_#e0b52c]">
                <Sparkle className="w-3.5" color="#243453" />
                {t.groups.age}
              </div>
            </div>
          </Reveal>

          {/* текст */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionTitle id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
              <Squiggle className="mt-3 w-24" color="#FF786F" />
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
                {t.about.text}
              </p>
            </Reveal>

            <ul className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3">
              {t.about.features.map((f, i) => {
                const { icon: Icon, icon_bg, shape } = features[i];
                return (
                  <Reveal
                    as="li"
                    key={i}
                    delay={0.05 * i}
                    className={`group flex items-start gap-3 bg-white p-3.5 ring-2 ring-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1 hover:shadow-[0_10px_0_-4px_rgba(50,100,245,0.16)] min-[420px]:flex-col lg:p-4 ${shape}`}
                  >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${icon_bg}`}
                      >
                        <Icon size={22} strokeWidth={2.3} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-[0.98rem] font-extrabold leading-snug text-ink">{f.title}</span>
                        <span className="mt-1 block text-sm leading-snug text-ink-soft">{f.text}</span>
                      </span>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
