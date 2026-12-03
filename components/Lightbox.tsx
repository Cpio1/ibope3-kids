"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { GalleryPhoto } from "@/data/gallery";
import { assetPath } from "@/lib/assetPath";
import { useScrollLock } from "@/hooks/useScrollLock";

type Props = {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

/**
 * Полноэкранный просмотр фото. Рендерится в портал поверх шапки (z-[60]),
 * ничего на странице не скрывает — только блокирует прокрутку.
 */
export default function Lightbox({ photos, index, onClose, onChange }: Props) {
  const { t, lang } = useLanguage();
  const [direction, setDirection] = useState(0);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const open = index !== null;
  const total = photos.length;

  useEffect(() => setMounted(true), []);
  useScrollLock(open);

  const go = useCallback(
    (step: number) => {
      if (index === null || total < 2) return;
      setDirection(step);
      onChange((index + step + total) % total);
    },
    [index, total, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const idx = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          items[items.length - 1]?.focus();
        } else if (!e.shiftKey && idx === items.length - 1) {
          e.preventDefault();
          items[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open, onClose, go]);

  // Предзагрузка соседних фото
  useEffect(() => {
    if (index === null || total < 2) return;
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.src = assetPath(photos[(i + total) % total].src);
    });
  }, [index, photos, total]);

  if (!mounted) return null;
  const photo = index !== null ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <motion.div
          ref={dialogRef}
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.dialog}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 px-3 pb-[max(1rem,var(--safe-bottom))] pt-[max(1rem,var(--safe-top))] sm:px-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
            else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) onClose();
          }}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.figure
              key={photo.src}
              custom={direction}
              className="pointer-events-none relative flex max-h-full max-w-full flex-col items-center"
              initial={{ opacity: 0, x: direction * 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -60, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(photo.src)}
                alt={photo.alt[lang]}
                width={photo.width}
                height={photo.height}
                decoding="async"
                className="pointer-events-auto max-h-[calc(100svh-7rem)] w-auto max-w-full rounded-[1.6rem_1.6rem_1.6rem_0.6rem] border-[5px] border-white bg-white object-contain shadow-2xl"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              />
              <figcaption className="mt-3 max-w-xl text-center text-sm font-semibold text-white/85">
                {photo.alt[lang]}
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.close}
            className="focus-light absolute right-3 top-[max(0.75rem,var(--safe-top))] grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform hover:rotate-90 active:scale-90 sm:right-5 sm:top-5"
          >
            <X size={24} aria-hidden="true" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.gallery.prev}
                className="focus-light absolute bottom-[max(1rem,var(--safe-bottom))] left-4 grid h-12 w-12 place-items-center rounded-full bg-white/95 text-ink transition-transform hover:-translate-x-0.5 active:scale-90 sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2"
              >
                <ChevronLeft size={26} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.gallery.next}
                className="focus-light absolute bottom-[max(1rem,var(--safe-bottom))] right-4 grid h-12 w-12 place-items-center rounded-full bg-white/95 text-ink transition-transform hover:translate-x-0.5 active:scale-90 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2"
              >
                <ChevronRight size={26} aria-hidden="true" />
              </button>
              <p
                className="absolute bottom-[max(1.6rem,calc(var(--safe-bottom)+0.6rem))] left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-3 py-1 text-sm font-bold text-white sm:bottom-5"
                aria-live="polite"
              >
                {t.gallery.counter.replace("{current}", String((index ?? 0) + 1)).replace("{total}", String(total))}
              </p>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
