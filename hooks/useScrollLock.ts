"use client";

import { useEffect } from "react";

let locks = 0;
let saved: { overflow: string; paddingRight: string } | null = null;

/**
 * Блокирует прокрутку страницы (для меню и lightbox), компенсируя ширину полосы прокрутки,
 * чтобы контент не «прыгал». Ничего на странице не скрывается.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    if (locks === 0) {
      const scrollbar = window.innerWidth - html.clientWidth;
      saved = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
      html.style.overflow = "hidden";
      if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;
      html.style.setProperty("--scrollbar-comp", `${Math.max(0, scrollbar)}px`);
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks === 0 && saved) {
        html.style.overflow = saved.overflow;
        html.style.paddingRight = saved.paddingRight;
        html.style.removeProperty("--scrollbar-comp");
        saved = null;
      }
    };
  }, [active]);
}
