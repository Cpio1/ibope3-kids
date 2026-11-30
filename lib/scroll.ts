/** Плавно прокручивает к секции с учётом высоты шапки (через scroll-padding-top / scroll-margin-top). */
export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  if (id === "top") {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname + window.location.search);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
