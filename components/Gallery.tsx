"use client";

import { useCallback, useState } from "react";
import { Camera, Expand } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { galleryPhotos } from "@/data/gallery";
import { assetPath } from "@/lib/assetPath";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import Lightbox from "./Lightbox";
import { Flower, Sparkle, Star, Sun } from "./Decorations";

const tileShapes = [
  "rounded-[1.75rem_1.75rem_1.75rem_0.6rem]",
  "rounded-[1.75rem]",
  "rounded-[0.6rem_1.75rem_1.75rem_1.75rem]",
  "rounded-[1.75rem_0.6rem_1.75rem_1.75rem]",
];

function EmptyGallery() {
  const { t } = useLanguage();
  return (
    <div className="relative mx-auto mt-10 flex max-w-3xl flex-col items-center rounded-[2.5rem] border-[3px] border-dashed border-brand/25 bg-white/70 px-6 py-10 text-center sm:px-10 sm:py-12">
      {/* стопка пустых рамок */}
      <div className="relative h-32 w-48 sm:h-36 sm:w-56" aria-hidden="true">
        <div className="absolute inset-0 -rotate-[9deg] rounded-2xl bg-coral-soft p-2.5 pb-7 shadow-[0_6px_0_-2px_rgba(36,52,83,0.08)]">
          <div className="h-full w-full rounded-xl bg-coral/30" />
        </div>
        <div className="absolute inset-0 rotate-[7deg] rounded-2xl bg-sun-soft p-2.5 pb-7 shadow-[0_6px_0_-2px_rgba(36,52,83,0.08)]">
          <div className="h-full w-full rounded-xl bg-sun/50" />
        </div>
        <div className="absolute inset-0 rounded-2xl bg-white p-2.5 pb-7 shadow-[0_10px_0_-4px_rgba(50,100,245,0.18)] ring-2 ring-sky">
          <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-xl bg-sky">
            <svg viewBox="0 0 120 70" className="absolute inset-x-0 bottom-0 w-full">
              <path d="M0 70V48l28-22 24 20 20-14 48 28v10z" fill="#4CC9A0" />
              <path d="M0 70V56l40-18 30 20 50-16v28z" fill="#3FB68E" />
            </svg>
            <Sun className="absolute right-3 top-2 w-9" />
            <Camera className="relative text-brand" size={26} strokeWidth={2.4} />
          </div>
        </div>
        <Sparkle className="absolute -right-6 -top-3 w-5 animate-twinkle" color="#FFD54A" />
        <Star className="absolute -left-7 bottom-2 w-4 animate-twinkle" style={{ animationDelay: "-1.4s" }} />
      </div>
      <h3 className="mt-8 text-xl font-black text-ink sm:text-2xl">{t.gallery.emptyTitle}</h3>
      <p className="mt-2 max-w-md text-pretty text-base leading-relaxed text-ink-soft">{t.gallery.emptyText}</p>
    </div>
  );
}

export default function Gallery() {
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const photos = galleryPhotos;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-cream">
      <div className={`${photos.length ? "screen-section" : ""} relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-12`}>
        <Flower className="absolute right-[5%] top-14 w-7 animate-sway" color="#FF786F" />
        <Reveal>
          <SectionTitle
            id="gallery-title"
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.title}
            subtitle={t.gallery.subtitle}
            align="center"
            eyebrowColor="mint"
          />
        </Reveal>

        {photos.length === 0 ? (
          <Reveal delay={0.1}>
            <EmptyGallery />
          </Reveal>
        ) : (
          <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {photos.map((photo, i) => (
              <li key={photo.src}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${t.gallery.open}: ${photo.alt[lang]}`}
                  className={`group relative block aspect-[4/3] w-full overflow-hidden bg-sky ${tileShapes[i % tileShapes.length]}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(photo.src)}
                    alt={photo.alt[lang]}
                    width={photo.width}
                    height={photo.height}
                    loading={i < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/15" aria-hidden="true" />
                  <span
                    className="absolute bottom-3 right-3 grid h-10 w-10 scale-75 place-items-center rounded-full bg-white text-brand opacity-0 transition-[opacity,scale] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand size={18} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Lightbox photos={photos} index={index} onClose={close} onChange={setIndex} />
    </section>
  );
}
