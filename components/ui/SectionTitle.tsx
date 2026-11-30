import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  eyebrowColor?: "brand" | "coral" | "sun" | "mint";
};

const eyebrowColors = {
  brand: "bg-brand/10 text-brand",
  coral: "bg-coral/15 text-[#c9443b]",
  sun: "bg-sun/40 text-ink",
  mint: "bg-mint/15 text-[#167a5a]",
};

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  id,
  eyebrowColor = "brand",
}: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] ${
          tone === "light" ? "bg-white/15 text-white" : eyebrowColors[eyebrowColor]
        }`}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path
            d="M5 0l1.3 3.4L10 5 6.3 6.3 5 10 3.7 6.3 0 5l3.7-1.6z"
            fill="currentColor"
          />
        </svg>
        {eyebrow}
      </span>
      <h2
        id={id}
        className={`mt-3 text-balance text-[1.7rem] font-black leading-[1.15] sm:text-[2rem] lg:text-[2.25rem] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-3 text-pretty text-base leading-relaxed sm:text-[1.05rem] ${
            tone === "light" ? "text-white/85" : "text-ink-soft"
          } ${center ? "mx-auto" : ""} max-w-xl`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
