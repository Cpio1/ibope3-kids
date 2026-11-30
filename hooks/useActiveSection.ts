"use client";

import { useEffect, useState } from "react";

/**
 * Определяет текущую секцию через Intersection Observer.
 * Активной считается секция, пересекающая «линию чтения» чуть ниже шапки.
 */
export function useActiveSection(ids: readonly string[], headerHeight: number) {
  const [active, setActive] = useState<string | null>(null);
  const [viewportH, setViewportH] = useState(0);

  useEffect(() => {
    const update = () => setViewportH(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!viewportH) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const visible = new Set<string>();
    const line = Math.round(headerHeight + 32);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      // Полоса высотой 2px на «линии чтения» под шапкой
      { rootMargin: `-${line}px 0px -${Math.max(0, viewportH - line - 2)}px 0px`, threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, headerHeight, viewportH]);

  return active;
}
