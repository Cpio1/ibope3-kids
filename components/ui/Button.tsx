import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "sun" | "coral" | "outline" | "white" | "whatsapp";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_6px_0_0_#1d41b3] hover:bg-brand-600 active:shadow-[0_2px_0_0_#1d41b3]",
  sun: "bg-sun text-ink shadow-[0_6px_0_0_#e0b52c] hover:bg-[#ffcd2b] active:shadow-[0_2px_0_0_#e0b52c]",
  coral:
    "bg-coral text-white shadow-[0_6px_0_0_#d9544b] hover:bg-coral-600 active:shadow-[0_2px_0_0_#d9544b]",
  outline:
    "bg-white text-ink ring-2 ring-inset ring-ink/15 shadow-[0_6px_0_0_rgba(36,52,83,0.12)] hover:ring-brand/50 hover:text-brand active:shadow-[0_2px_0_0_rgba(36,52,83,0.12)]",
  white:
    "bg-white text-brand shadow-[0_6px_0_0_rgba(15,30,90,0.25)] hover:bg-sky active:shadow-[0_2px_0_0_rgba(15,30,90,0.25)]",
  whatsapp:
    "bg-[#25D366] text-[#0b3b22] shadow-[0_6px_0_0_#1ca851] hover:bg-[#2fe072] active:shadow-[0_2px_0_0_#1ca851]",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm gap-2",
  md: "min-h-12 px-5 text-[0.95rem] gap-2",
  lg: "min-h-13 px-6 text-base gap-2.5",
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  external?: boolean;
};

/**
 * Кнопка-ссылка с «пружинящим» откликом: лёгкий подъём при наведении (anticipation)
 * и сжатие при нажатии (squash). Анимируются только transform и box-shadow.
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  icon,
  external,
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      {...ext}
      {...props}
      className={`group inline-flex select-none items-center justify-center rounded-full font-extrabold tracking-[0.005em] transition-[transform,box-shadow,background-color,color] duration-200 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-0.5 active:translate-y-1 active:scale-y-[0.97] active:duration-75 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon ? (
        <span className="inline-flex shrink-0 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </a>
  );
}
