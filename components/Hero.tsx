"use client";

import { ArrowDown, Languages, Smile, Users, UtensilsCrossed } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { kindergarten } from "@/data/kindergarten";
import { heroPhoto, type GalleryPhoto } from "@/data/gallery";
import { assetPath } from "@/lib/assetPath";
import { scrollToSection } from "@/lib/scroll";
import { ButtonLink } from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Boy, Girl } from "./Mascot";
import { Balloon, Blocks, Cloud, Dots, Flower, Rainbow, Sparkle, Star, Sun } from "./Decorations";

const factStyles = [
  { icon: Users, cls: "bg-brand text-white", iconCls: "bg-white/20" },
  { icon: Smile, cls: "bg-sun text-ink", iconCls: "bg-white/50" },
  { icon: UtensilsCrossed, cls: "bg-coral text-white", iconCls: "bg-white/20" },
  { icon: Languages, cls: "bg-white text-ink ring-2 ring-ink/10", iconCls: "bg-sky text-brand" },
];

/** Подсвечивает название бренда внутри заголовка. */
function BrandTitle({ text }: { text: string }) {
  // Слово с брендом целиком (вместе с окончанием «-тен») не переносится
  const match = text.match(/(\S*)iBópe-3(\S*)/);
  if (!match || match.index === undefined) return <>{text}</>;
  const suffix = match[2];
  const rest = text.slice(match.index + match[0].length);
  return (
    <>
      {text.slice(0, match.index)}
      <span className="whitespace-nowrap">
        {match[1]}
        <span className="relative inline-block text-brand">
          iB<span className="text-coral">ó</span>pe-3
          <svg
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full sm:h-3"
                aria-hidden="true"
              >
                <path d="M3 9c30-8 60-8 97-2s70 4 97-3" stroke="#FFD54A" strokeWidth="6" strokeLinecap="round" fill="none" />
          </svg>
        </span>
        {suffix}
      </span>
      {rest}
    </>
  );
}

/**
 * Реальное фото на главном экране. Фото показывается целиком в своих пропорциях
 * (рамка имеет то же соотношение сторон, что и файл), вокруг — прежние фигурки и маскоты.
 */
function HeroPhoto({ photo }: { photo: GalleryPhoto }) {
  const { lang } = useLanguage();
  return (
    <div
      className="relative mx-auto w-full max-w-[22rem] animate-pop sm:max-w-[28rem] lg:max-w-[33rem]"
      style={{ animationDelay: "200ms" }}
    >
      <div className="relative aspect-[1/0.92]">
        {/* органическая форма-подложка */}
        <svg viewBox="0 0 500 460" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id="hero-blob">
              <path d="M262 18c86 4 168 52 206 128 36 72 22 168-34 228-52 56-136 80-214 76-84-4-164-44-198-116C-12 260 4 166 58 100 108 40 184 14 262 18z" />
            </clipPath>
          </defs>
          <path
            d="M262 18c86 4 168 52 206 128 36 72 22 168-34 228-52 56-136 80-214 76-84-4-164-44-198-116C-12 260 4 166 58 100 108 40 184 14 262 18z"
            fill="#3264F5"
          />
          <g clipPath="url(#hero-blob)">
            <path d="M-20 350c80-40 160-44 230-18s170 26 300-20V480H-20z" fill="#4CC9A0" />
            <path d="M64 384c60-24 130-26 196-8 68 18 136 14 190-14" stroke="#FFFCF2" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" fill="none" opacity=".7" />
          </g>
        </svg>

        <Rainbow className="absolute left-[22%] top-[1%] w-[56%] opacity-95" />
        <Cloud className="motion-desktop absolute -left-[3%] top-[6%] w-[22%] animate-drift" />
        <Cloud className="motion-desktop absolute -right-[2%] top-[64%] w-[18%] animate-drift" style={{ animationDelay: "-12s" }} />

        {/* фото в фигурной рамке */}
        <figure className="absolute left-[7%] right-[7%] top-[13%] -rotate-2 rounded-[2rem_2rem_2rem_0.8rem] bg-white p-1.5 shadow-[0_12px_0_-4px_rgba(36,52,83,0.18)] sm:p-2 sm:rounded-[2.4rem_2.4rem_2.4rem_1rem]">
          <div
            className="overflow-hidden rounded-[1.6rem_1.6rem_1.6rem_0.5rem] bg-sky sm:rounded-[1.9rem_1.9rem_1.9rem_0.6rem]"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(photo.src)}
              alt={photo.alt[lang]}
              width={photo.width}
              height={photo.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        </figure>

        <Sun className="motion-desktop absolute right-[1%] top-[2%] w-[16%] animate-float" />

        {/* шарики */}
        <Balloon className="motion-desktop absolute left-[3%] top-[1%] w-[8%] animate-float" color="#FF786F" />
        <Balloon className="motion-desktop absolute left-[11%] top-[3%] w-[7%] animate-float" color="#FFD54A" style={{ animationDelay: "-2s" }} />
        <Balloon className="motion-desktop absolute right-[19%] top-[0%] w-[7%] animate-float" color="#FFFFFF" style={{ animationDelay: "-3.4s" }} />

        {/* маскоты выглядывают из-за нижних углов рамки */}
        <Girl className="absolute -bottom-[3%] -left-[2%] w-[19%] animate-bob drop-shadow-[0_8px_0_rgba(36,52,83,0.12)]" />
        <Boy
          className="absolute -bottom-[4%] -right-[1%] w-[19%] animate-bob drop-shadow-[0_8px_0_rgba(36,52,83,0.12)]"
          style={{ animationDelay: "-1.8s" }}
        />

        <Blocks className="absolute bottom-[1%] left-[50%] w-[9%] -translate-x-1/2" />
        <Flower className="absolute bottom-[3%] left-[19%] w-[6%] animate-sway" color="#FF786F" />
        <Flower className="absolute bottom-[4%] right-[20%] w-[5.5%] animate-sway" color="#FFD54A" style={{ animationDelay: "-2.5s" }} />
        <Star className="absolute left-[1%] top-[40%] w-[5%] animate-twinkle" />
        <Sparkle className="absolute right-[1%] top-[44%] w-[4%] animate-twinkle" color="#FFD54A" style={{ animationDelay: "-1.6s" }} />
      </div>
    </div>
  );
}

/** Прежняя иллюстрация — показывается, если в data/gallery.ts heroPhoto = null. */
function HeroIllustration({ label }: { label: string }) {
  return (
    <div
      className="relative mx-auto w-full max-w-[22rem] animate-pop sm:max-w-[28rem] lg:max-w-[33rem]"
      style={{ animationDelay: "200ms" }}
      role="img"
      aria-label={label}
    >
      <div className="relative aspect-[1/0.92]">
        {/* органическая форма */}
        <svg viewBox="0 0 500 460" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id="hero-blob">
              <path d="M262 18c86 4 168 52 206 128 36 72 22 168-34 228-52 56-136 80-214 76-84-4-164-44-198-116C-12 260 4 166 58 100 108 40 184 14 262 18z" />
            </clipPath>
          </defs>
          <path
            d="M262 18c86 4 168 52 206 128 36 72 22 168-34 228-52 56-136 80-214 76-84-4-164-44-198-116C-12 260 4 166 58 100 108 40 184 14 262 18z"
            fill="#3264F5"
          />
          <g clipPath="url(#hero-blob)">
          <path d="M-20 350c80-40 160-44 230-18s170 26 300-20V480H-20z" fill="#4CC9A0" />
          <path d="M64 384c60-24 130-26 196-8 68 18 136 14 190-14" stroke="#FFFCF2" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" fill="none" opacity=".7" />
          </g>
        </svg>

        <Rainbow className="absolute left-[14%] top-[16%] w-[72%] opacity-95" />
        <Sun className="motion-desktop absolute right-[4%] top-[2%] w-[16%] animate-float" />
        <Cloud className="motion-desktop absolute left-[2%] top-[30%] w-[22%] animate-drift" />
        <Cloud className="motion-desktop absolute right-[8%] top-[34%] w-[18%] animate-drift" style={{ animationDelay: "-12s" }} />

        {/* шарики */}
        <Balloon className="motion-desktop absolute left-[16%] top-[4%] w-[8%] animate-float" color="#FF786F" />
        <Balloon className="motion-desktop absolute left-[24%] top-[9%] w-[7%] animate-float" color="#FFD54A" style={{ animationDelay: "-2s" }} />
        <Balloon className="motion-desktop absolute right-[24%] top-[11%] w-[7%] animate-float" color="#FFFFFF" style={{ animationDelay: "-3.4s" }} />

        {/* маскоты */}
        <Girl className="absolute bottom-[9%] left-[18%] w-[30%] animate-bob drop-shadow-[0_8px_0_rgba(36,52,83,0.12)]" />
        <Boy
          className="absolute bottom-[7%] right-[18%] w-[30%] animate-bob drop-shadow-[0_8px_0_rgba(36,52,83,0.12)]"
          style={{ animationDelay: "-1.8s" }}
        />

        <Blocks className="absolute bottom-[4%] left-[46%] w-[10%] -translate-x-1/2" />
        <Flower className="absolute bottom-[12%] left-[8%] w-[7%] animate-sway" color="#FF786F" />
        <Flower className="absolute bottom-[14%] right-[6%] w-[6%] animate-sway" color="#FFD54A" style={{ animationDelay: "-2.5s" }} />
        <Star className="absolute left-[4%] top-[12%] w-[5%] animate-twinkle" />
        <Sparkle className="absolute right-[2%] top-[48%] w-[4%] animate-twinkle" color="#FFD54A" style={{ animationDelay: "-1.6s" }} />
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="screen-hero relative isolate flex items-center overflow-hidden bg-cream pt-[calc(var(--header-h)+1.25rem)] pb-14 sm:pb-16 lg:pb-12"
    >
      {/* фон: мягкие облака и фигурки */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-sky/80 blur-0" />
        <Cloud className="motion-desktop absolute left-[6%] top-[16%] w-20 animate-drift opacity-90 sm:w-28" color="#EAF5FF" />
        <Cloud className="motion-desktop absolute right-[38%] top-[10%] hidden w-24 animate-drift lg:block" color="#EAF5FF" style={{ animationDelay: "-9s" }} />
        <Star className="absolute left-[46%] top-[22%] hidden w-4 animate-twinkle lg:block" />
        <Sparkle className="absolute bottom-[18%] left-[4%] w-4 animate-twinkle" style={{ animationDelay: "-1.2s" }} />
        <Dots className="absolute bottom-10 left-[38%] hidden w-14 opacity-25 lg:block" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:px-8">
        {/* текст */}
        <div className="relative z-10 text-center lg:text-left">
          <span
            className="inline-flex animate-rise items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-brand shadow-[0_4px_0_0_rgba(50,100,245,0.12)] ring-2 ring-brand/10"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
            </span>
            {t.hero.badge}
          </span>

          <h1
            id="hero-title"
            className="mt-5 animate-rise text-balance text-[2rem] font-black leading-[1.12] text-ink min-[400px]:text-[2.25rem] sm:text-[2.75rem] lg:text-[2.85rem] xl:text-[3.25rem]"
            style={{ animationDelay: "80ms" }}
          >
            <BrandTitle text={t.hero.title} />
          </h1>

          <p
            className="mx-auto mt-5 max-w-xl animate-rise text-pretty text-[1.05rem] leading-relaxed text-ink-soft sm:text-lg lg:mx-0"
            style={{ animationDelay: "160ms" }}
          >
            {t.hero.description}
          </p>

          <div
            className="mt-7 flex animate-rise flex-col items-stretch justify-center gap-3 min-[400px]:flex-row min-[400px]:items-center lg:justify-start"
            style={{ animationDelay: "240ms" }}
          >
            <ButtonLink
              href={kindergarten.whatsappHref}
              external
              variant="primary"
              size="lg"
              icon={<WhatsAppIcon size={22} />}
            >
              {t.hero.ctaContact}
            </ButtonLink>
            <ButtonLink
              href="#about"
              variant="outline"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              icon={<ArrowDown size={20} className="transition-transform group-hover:translate-y-0.5" aria-hidden="true" />}
            >
              {t.hero.ctaMore}
            </ButtonLink>
          </div>

          <ul className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-2.5 sm:gap-3 lg:mx-0 lg:flex lg:max-w-none lg:flex-wrap">
            {t.hero.facts.map((fact, i) => {
              const { icon: Icon, cls, iconCls } = factStyles[i];
              return (
                <li
                  key={i}
                  className={`flex animate-pop items-center gap-2.5 rounded-[1.1rem] py-2 pl-2 pr-3.5 text-left text-[0.9rem] font-extrabold leading-tight sm:text-[0.95rem] ${cls} ${
                    i % 2 ? "lg:rounded-tr-[0.4rem]" : "lg:rounded-bl-[0.4rem]"
                  }`}
                  style={{ animationDelay: `${320 + i * 70}ms` }}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconCls}`}>
                    <Icon size={18} aria-hidden="true" strokeWidth={2.4} />
                  </span>
                  {fact}
                </li>
              );
            })}
          </ul>
        </div>

        {/* фото / иллюстрация */}
        {heroPhoto ? <HeroPhoto photo={heroPhoto} /> : <HeroIllustration label={t.hero.illustration} />}
      </div>
    </section>
  );
}
