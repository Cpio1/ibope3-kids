"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { Dict } from "@/data/translations";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { Cloud, Sparkle, Star, Wave } from "./Decorations";

/* ---------- иллюстрации занятий ---------- */
function Robot() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <line x1="50" y1="14" x2="50" y2="24" stroke="#243453" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="12" r="5" fill="#FF786F" className="origin-center animate-twinkle" style={{ transformBox: "fill-box" }} />
      <rect x="24" y="24" width="52" height="38" rx="12" fill="#3264F5" />
      <rect x="31" y="31" width="38" height="22" rx="8" fill="#EAF5FF" />
      <circle cx="41" cy="42" r="4" fill="#243453" />
      <circle cx="59" cy="42" r="4" fill="#243453" />
      <path d="M45 48q5 3 10 0" stroke="#243453" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <rect x="18" y="38" width="6" height="12" rx="3" fill="#243453" />
      <rect x="76" y="38" width="6" height="12" rx="3" fill="#243453" />
      <rect x="30" y="64" width="40" height="24" rx="8" fill="#FF786F" />
      <circle cx="42" cy="76" r="4" fill="#FFD54A" />
      <rect x="50" y="72" width="12" height="3" rx="1.5" fill="#fff" />
      <rect x="50" y="78" width="8" height="3" rx="1.5" fill="#fff" />
      <rect x="34" y="88" width="10" height="7" rx="3" fill="#243453" />
      <rect x="56" y="88" width="10" height="7" rx="3" fill="#243453" />
    </svg>
  );
}
function Speech() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <path d="M12 18h50a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10H34l-12 10v-10h-10A10 10 0 0 1 2 48V28a10 10 0 0 1 10-10z" fill="#fff" />
      <text x="37" y="47" textAnchor="middle" fontSize="24" fontWeight="900" fill="#FF786F" fontFamily="inherit">Әә</text>
      <path d="M48 52h38a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10h-6v9l-11-9H48a10 10 0 0 1-10-10V62a10 10 0 0 1 10-10z" fill="#3264F5" />
      <text x="67" y="79" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff" fontFamily="inherit">Ұү</text>
    </svg>
  );
}
function Pottery() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <ellipse cx="50" cy="86" rx="40" ry="8" fill="#243453" opacity=".85" />
      <ellipse cx="50" cy="82" rx="40" ry="8" fill="#9FB3D6" />
      <path d="M36 22h28c0 6-6 8-6 14 0 6 16 12 16 28 0 10-10 18-24 18S26 74 26 64c0-16 16-22 16-28 0-6-6-8-6-14z" fill="#E08A5C" />
      <ellipse cx="50" cy="22" rx="14" ry="4" fill="#C46E43" />
      <path d="M30 60q20 8 40 0" stroke="#FFD54A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M33 68q17 6 34 0" stroke="#FFFCF2" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 6" />
      <path d="M84 30q6 4 0 10M90 24q10 9 0 22" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
function Dance() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <path d="M10 70c14-24 30 10 44-14s28-6 36-20" stroke="#FF786F" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M14 82c14-16 30 6 44-10s24-4 32-14" stroke="#FFD54A" strokeWidth="5" strokeLinecap="round" fill="none" />
      <g fill="#243453">
        <ellipse cx="30" cy="40" rx="7" ry="5.5" transform="rotate(-20 30 40)" />
        <rect x="35" y="12" width="3.4" height="29" rx="1.7" />
        <path d="M36.7 12q10 2 12 12-4-5-12-6z" />
        <ellipse cx="66" cy="28" rx="6" ry="4.6" transform="rotate(-20 66 28)" />
        <ellipse cx="82" cy="22" rx="6" ry="4.6" transform="rotate(-20 82 22)" />
        <rect x="70" y="6" width="3" height="22" rx="1.5" />
        <rect x="86" y="1" width="3" height="21" rx="1.5" />
        <path d="M70 6l19-5v5l-19 5z" />
      </g>
    </svg>
  );
}
function Belt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <circle cx="50" cy="46" r="34" fill="#fff" />
      <circle cx="50" cy="46" r="34" fill="none" stroke="#243453" strokeWidth="3" strokeDasharray="4 6" opacity=".2" />
      <rect x="8" y="40" width="84" height="14" rx="7" fill="#243453" />
      <path d="M44 50l-14 34 9 2 13-30zM56 50l14 34-9 2-13-30z" fill="#243453" />
      <rect x="40" y="36" width="20" height="22" rx="6" fill="#3264F5" />
      <path d="M33 78l6 1M64 78l6 1" stroke="#FFD54A" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 18l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="#FFD54A" />
    </svg>
  );
}

type Key = keyof Dict["activities"]["items"];
const cards: {
  key: Key;
  Art: () => React.ReactElement;
  bg: string;
  blob: string;
  tilt: string;
}[] = [
  { key: "robotics", Art: Robot, bg: "bg-sun-soft", blob: "bg-sun", tilt: "lg:-rotate-1" },
  { key: "speech", Art: Speech, bg: "bg-coral-soft", blob: "bg-coral", tilt: "lg:rotate-1" },
  { key: "pottery", Art: Pottery, bg: "bg-mint-soft", blob: "bg-mint", tilt: "lg:-rotate-[0.8deg]" },
  { key: "dance", Art: Dance, bg: "bg-lilac-soft", blob: "bg-lilac", tilt: "lg:rotate-[0.6deg]" },
  { key: "taekwondo", Art: Belt, bg: "bg-sky", blob: "bg-brand", tilt: "lg:-rotate-[0.6deg]" },
];

const shapes = [
  "rounded-[2rem_2rem_2rem_0.75rem]",
  "rounded-[2rem_0.75rem_2rem_2rem]",
  "rounded-[0.75rem_2rem_2rem_2rem]",
  "rounded-[2rem_2rem_0.75rem_2rem]",
  "rounded-[2rem_0.75rem_2rem_2rem]",
];

export default function Activities() {
  const { t } = useLanguage();

  return (
    <section id="activities" aria-labelledby="activities-title" className="relative bg-brand">
      <Wave fill="#3264F5" className="absolute -top-[23px] left-0 sm:-top-[39px]" />
      <div className="screen-section relative mx-auto flex max-w-7xl flex-col justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:overflow-visible lg:px-8 lg:py-12">
        <Cloud className="motion-desktop absolute right-[4%] top-8 w-20 animate-drift opacity-20 sm:w-28" />
        <Star className="absolute left-[52%] top-14 hidden w-5 animate-twinkle md:block" />
        <Sparkle className="absolute bottom-10 left-[3%] w-4 animate-twinkle" color="#FFD54A" />

        <Reveal>
          <SectionTitle
            id="activities-title"
            eyebrow={t.activities.eyebrow}
            title={t.activities.title}
            subtitle={t.activities.subtitle}
            tone="light"
          />
        </Reveal>

        <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-6 lg:gap-5">
          {cards.map(({ key, Art, bg, blob, tilt }, i) => {
            const item = t.activities.items[key];
            const wide = i >= 3;
            return (
              <Reveal
                as="li"
                key={key}
                delay={0.06 * i}
                className={`${i === 4 ? "sm:col-span-2" : ""} ${wide ? "lg:col-span-3" : "lg:col-span-2"} ${i === 1 ? "lg:translate-y-4" : ""}`}
              >
                <article
                  className={`group flex h-full items-center gap-4 p-4 text-left transition-[rotate,translate,box-shadow] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1.5 lg:hover:rotate-0 hover:shadow-[0_14px_0_-6px_rgba(10,25,90,0.35)] sm:p-5 ${
                    wide ? "lg:flex-row" : "lg:flex-col lg:items-center lg:text-center"
                  } ${bg} ${shapes[i]} ${tilt}`}
                >
                  <div
                    className={`relative grid shrink-0 place-items-center rounded-[42%_58%_60%_40%/45%_50%_50%_55%] p-2.5 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-105 group-hover:-rotate-3 h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 ${blob}`}
                  >
                    <div className="h-full w-full">
                      <Art />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-black leading-tight text-ink sm:text-xl">{item.title}</h3>
                    <p className="mt-1.5 text-pretty text-[0.93rem] leading-snug text-ink-soft sm:text-[0.97rem]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <Wave fill="#FFFCF2" className="relative -mb-px" />
    </section>
  );
}
