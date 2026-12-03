"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { galleryPhotos, type GalleryPhoto } from "@/data/gallery";
import { assetPath } from "@/lib/assetPath";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import Lightbox from "./Lightbox";
import { Flower, Sparkle, Star, Sun } from "./Decorations";

/** Фигурные рамки: внешняя форма рамки и внутренняя форма фото (в стиле iBópe Playland). */
const tileShapes = [
  { frame: "rounded-[1.5rem_1.5rem_1.5rem_0.6rem]", photo: "rounded-[1.1rem_1.1rem_1.1rem_0.35rem]" },
  { frame: "rounded-[1.5rem]", photo: "rounded-[1.1rem]" },
  { frame: "rounded-[0.6rem_1.5rem_1.5rem_1.5rem]", photo: "rounded-[0.35rem_1.1rem_1.1rem_1.1rem]" },
  { frame: "rounded-[1.5rem_0.6rem_1.5rem_1.5rem]", photo: "rounded-[1.1rem_0.35rem_1.1rem_1.1rem]" },
];
/** Цветные подложки за рамками и лёгкий наклон — чередуются. */
const tileBacks = ["bg-sun", "bg-coral-soft", "bg-mint-soft", "bg-sky", "bg-lilac-soft"];
const tileTilts = ["-rotate-[1.5deg]", "rotate-[1.2deg]", "-rotate-[0.8deg]", "rotate-[1.6deg]", "-rotate-[1.2deg]"];
const backTilts = ["rotate-[4deg]", "-rotate-[4deg]", "rotate-[3deg]", "-rotate-[3deg]", "rotate-[4deg]"];

/** Плитки имеют портретную форму 3:4; фото других пропорций вписываются целиком (без обрезки). */
const TILE_RATIO = 3 / 4;

/** Сколько фото на странице: телефон — 2×2, планшет — 3, desktop — 5 в ряд. */
function usePageSize() {
  const [size, setSize] = useState(5);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setSize(lg.matches ? 5 : sm.matches ? 3 : 4);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return size;
}

function PhotoTile({
  photo,
  i,
  onOpen,
}: {
  photo: GalleryPhoto;
  i: number;
  onOpen: (i: number) => void;
}) {
  const { t, lang } = useLanguage();
  const shape = tileShapes[i % tileShapes.length];
  const fits = Math.abs(photo.width / photo.height - TILE_RATIO) < 0.04;
  return (
    <div className="relative">
      <span
        className={`absolute inset-1 ${shape.frame} ${tileBacks[i % tileBacks.length]} ${backTilts[i % backTilts.length]}`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => onOpen(i)}
        aria-label={`${t.gallery.open}: ${photo.alt[lang]}`}
        className={`group relative block w-full bg-white p-1.5 shadow-[0_8px_0_-3px_rgba(50,100,245,0.16)] ring-2 ring-ink/5 transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:rotate-0 focus-visible:rotate-0 sm:p-2 ${shape.frame} ${tileTilts[i % tileTilts.length]}`}
      >
        <span className={`relative block aspect-[3/4] w-full overflow-hidden bg-sky ${shape.photo}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(photo.src)}
            alt={photo.alt[lang]}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05] ${
              fits ? "object-cover" : "object-contain"
            }`}
          />
          <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10" aria-hidden="true" />
          <span
            className="absolute bottom-2 right-2 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white text-brand opacity-0 transition-[opacity,scale] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <Expand size={16} />
          </span>
        </span>
      </button>
    </div>
  );
}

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
  const { t } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const photos = galleryPhotos;

  const maxPerPage = usePageSize();
  const pageCount = Math.max(1, Math.ceil(photos.length / maxPerPage));
  // фото распределяются по страницам равномерно (5 фото на телефоне → 3 + 2, а не 4 + 1)
  const pageSize = Math.max(1, Math.ceil(photos.length / pageCount));
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(0);
  const current = Math.min(page, pageCount - 1);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const goPage = (next: number) => {
    const target = (next + pageCount) % pageCount;
    if (target === current) return;
    setDir(next > current ? 1 : -1);
    setPage(target);
  };

  const start = current * pageSize;
  const pagePhotos = photos.slice(start, start + pageSize);
  const cols = maxPerPage === 5 ? 5 : maxPerPage === 3 ? 3 : 2;
  const rows = Math.ceil(pageSize / cols);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-cream">
      <div className={`${photos.length ? "screen-section" : ""} relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-10`}>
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
          <Reveal delay={0.1} className="relative mt-7 sm:mt-8">
            <Sparkle className="absolute -top-3 left-[3%] hidden w-5 animate-twinkle sm:block" color="#FFD54A" />
            <Star className="absolute -bottom-2 right-[3%] hidden w-5 animate-twinkle sm:block" style={{ animationDelay: "-1.4s" }} />
            <div
              className="gallery-grid-wrap grid overflow-hidden px-2.5 py-3"
              style={{ "--cols": cols, "--rows": rows } as React.CSSProperties}
              onTouchStart={(e) => {
                touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
              }}
              onTouchEnd={(e) => {
                const s = touch.current;
                touch.current = null;
                if (!s || pageCount < 2) return;
                const dx = e.changedTouches[0].clientX - s.x;
                const dy = e.changedTouches[0].clientY - s.y;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) goPage(current + (dx < 0 ? 1 : -1));
              }}
            >
              {/* невидимая «распорка» по самой полной странице — высота блока не меняется при перелистывании */}
              <ul className="gallery-grid invisible col-start-1 row-start-1" aria-hidden="true">
                {Array.from({ length: pageSize }, (_, k) => (
                  <li key={k} className="p-1.5 sm:p-2">
                    <div className="aspect-[3/4]" />
                  </li>
                ))}
              </ul>
              <AnimatePresence initial={false} custom={dir} mode="wait">
                <motion.ul
                  key={`${pageSize}-${current}`}
                  custom={dir}
                  className="gallery-grid col-start-1 row-start-1 self-start"
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {pagePhotos.map((photo, k) => (
                    <li key={photo.src}>
                      <PhotoTile photo={photo} i={start + k} onOpen={setIndex} />
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            {pageCount > 1 && (
              <nav className="mt-4 flex items-center justify-center gap-3" aria-label={t.gallery.title}>
                <button
                  type="button"
                  onClick={() => goPage(current - 1)}
                  aria-label={t.gallery.prev}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white text-brand shadow-[0_4px_0_0_rgba(50,100,245,0.12)] ring-2 ring-brand/10 transition-transform hover:-translate-x-0.5 active:scale-90"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <ol className="flex items-center gap-1.5">
                  {Array.from({ length: pageCount }, (_, p) => (
                    <li key={p}>
                      <button
                        type="button"
                        onClick={() => goPage(p)}
                        aria-label={t.gallery.counter.replace("{current}", String(p + 1)).replace("{total}", String(pageCount))}
                        aria-current={p === current ? "true" : undefined}
                        className="grid h-8 min-w-6 place-items-center"
                      >
                        <span
                          className={`block h-2.5 rounded-full transition-all duration-300 ${
                            p === current ? "w-7 bg-brand" : "w-2.5 bg-brand/25 hover:bg-brand/45"
                          }`}
                        />
                      </button>
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  onClick={() => goPage(current + 1)}
                  aria-label={t.gallery.next}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white text-brand shadow-[0_4px_0_0_rgba(50,100,245,0.12)] ring-2 ring-brand/10 transition-transform hover:translate-x-0.5 active:scale-90"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </nav>
            )}
          </Reveal>
        )}
      </div>

      <Lightbox photos={photos} index={index} onClose={close} onChange={setIndex} />
    </section>
  );
}
