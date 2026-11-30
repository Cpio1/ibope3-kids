"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Учитывает системную настройку prefers-reduced-motion для всех анимаций Framer Motion. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
