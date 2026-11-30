"use client";

import { ArrowUpRight, Smile } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { groups, kindergarten, type GroupConfig } from "@/data/kindergarten";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import { Bear, Bunny } from "./Mascot";
import { Balloon, Blocks, Dots, Flower, Sparkle, Star } from "./Decorations";

const accents = {
  blue: {
    card: "bg-brand text-white",
    shape: "rounded-[11rem_11rem_2.25rem_2.25rem] sm:rounded-[14rem_14rem_2.5rem_2.5rem]",
    num: "bg-sun text-ink",
    chip: "bg-white/15 text-white",
    text: "text-white/85",
    button: "white" as const,
  },
  coral: {
    card: "bg-coral-soft text-ink",
    shape: "rounded-[2.25rem_2.25rem_2.25rem_2.25rem]",
    num: "bg-coral text-white",
    chip: "bg-white text-ink",
    text: "text-ink-soft",
    button: "coral" as const,
  },
};

function GroupCard({ group, index }: { group: GroupConfig; index: number }) {
  const { t } = useLanguage();
  const item = t.groups.items[index];
  const a = accents[group.accent];
  const isBlue = group.accent === "blue";

  return (
    <article
      className={`group relative flex h-full flex-col items-center px-6 pb-7 text-center transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1.5 sm:px-9 sm:pb-8 ${a.card} ${a.shape} ${
        isBlue ? "pt-16 sm:pt-20" : "pt-14 sm:pt-16"
      }`}
      aria-labelledby={`${group.id}-title`}
    >
      {/* фестончатый верх для второй группы */}
      {!isBlue && (
        <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute inset-x-6 -top-[13px] h-[14px] w-[calc(100%-3rem)]" aria-hidden="true">
          <path d="M0 24C12.5 0 37.5 0 50 24 62.5 0 87.5 0 100 24 112.5 0 137.5 0 150 24 162.5 0 187.5 0 200 24 212.5 0 237.5 0 250 24 262.5 0 287.5 0 300 24z" fill="#FFE4E1" />
        </svg>
      )}

      {/* маскот */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1 group-hover:rotate-[-4deg] ${
          isBlue ? "-top-9 w-24 sm:w-28" : "-top-12 w-20 sm:w-24"
        }`}
      >
        {group.mascot === "bear" ? <Bear className="w-full" /> : <Bunny className="w-full" />}
      </div>

      {/* декор */}
      {isBlue ? (
        <>
          <Star className="absolute left-8 top-20 w-5 animate-twinkle sm:left-14" />
          <Sparkle className="absolute right-9 top-24 w-4 animate-twinkle sm:right-16" color="#FFD54A" style={{ animationDelay: "-1s" }} />
          <Dots className="absolute bottom-6 right-6 w-12 opacity-20" color="#FFFFFF" />
        </>
      ) : (
        <>
          <Flower className="absolute left-6 top-10 w-6 animate-sway" color="#FF786F" />
          <Balloon className="motion-desktop absolute right-7 top-6 w-5 animate-float" color="#3264F5" />
          <Blocks className="absolute bottom-6 left-6 w-10 opacity-90" />
        </>
      )}

      <span className={`grid h-14 w-14 place-items-center rounded-2xl text-2xl font-black ${a.num} ${isBlue ? "rotate-[-6deg]" : "rotate-[6deg]"}`}>
        {index + 1}
      </span>
      <h3 id={`${group.id}-title`} className="mt-4 text-2xl font-black sm:text-[1.7rem]">
        {item.name}
      </h3>
      <p className={`mt-2 max-w-xs text-pretty text-base leading-relaxed ${a.text}`}>{item.text}</p>

      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {t.groups.chips.map((chip) => (
          <li key={chip} className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${a.chip}`}>
            {chip}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <ButtonLink
          href={kindergarten.whatsappHref}
          external
          variant={a.button}
          size="md"
          icon={<ArrowUpRight size={20} aria-hidden="true" />}
          className={isBlue ? "focus-light" : ""}
        >
          {t.groups.cta}
        </ButtonLink>
      </div>
    </article>
  );
}

export default function Groups() {
  const { t } = useLanguage();
  return (
    <section id="groups" aria-labelledby="groups-title" className="relative overflow-hidden bg-cream">
      <div className="screen-section relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-12">
        <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <SectionTitle id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} subtitle={t.groups.subtitle} eyebrowColor="coral" />
          <div className="flex shrink-0 items-center gap-3 rounded-[1.5rem_1.5rem_1.5rem_0.5rem] bg-sun px-5 py-3 shadow-[0_5px_0_0_#e0b52c]">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/60 text-ink">
              <Smile size={22} strokeWidth={2.4} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wide text-ink/70">{t.groups.ageLabel}</span>
              <span className="block text-xl font-black text-ink">{t.groups.age}</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-20 md:grid-cols-2 md:gap-8 lg:mt-16 lg:gap-12">
          {groups.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.1} className={i === 1 ? "md:mt-10" : ""}>
              <GroupCard group={g} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
