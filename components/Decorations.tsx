/**
 * Небольшие декоративные SVG-элементы «iBópe Playland».
 * Все элементы — aria-hidden и pointer-events-none, чтобы не мешать содержимому.
 */
type DecoProps = { className?: string; color?: string; style?: React.CSSProperties };

const base = "pointer-events-none select-none";

export function Cloud({ className = "", color = "#FFFFFF", style }: DecoProps) {
  return (
    <svg viewBox="0 0 120 60" className={`${base} ${className}`} style={style} aria-hidden="true">
      <path
        d="M24 56C11 56 3 49 3 40c0-9 7-15 16-15 1-12 11-21 24-21 10 0 18 5 22 13 3-2 7-3 11-3 11 0 19 8 19 18v1c9 0 22 4 22 12 0 7-7 11-16 11z"
        fill={color}
      />
    </svg>
  );
}

export function Star({ className = "", color = "#FFD54A", style }: DecoProps) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} style={style} aria-hidden="true">
      <path
        d="M12 1.8c.5 0 .9.3 1.1.7l2.5 5.2 5.6.8c1 .2 1.4 1.4.7 2.1l-4.1 4 1 5.6c.2 1-.9 1.7-1.8 1.3L12 18.8l-5 2.7c-.9.4-2-.3-1.8-1.3l1-5.6-4.1-4c-.7-.7-.3-1.9.7-2.1l5.6-.8 2.5-5.2c.2-.4.6-.7 1.1-.7z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkle({ className = "", color = "#FF786F", style }: DecoProps) {
  return (
    <svg viewBox="0 0 24 24" className={`${base} ${className}`} style={style} aria-hidden="true">
      <path d="M12 0c1 6 4.5 10 12 12-7.5 2-11 6-12 12-1-6-4.5-10-12-12C7.5 10 11 6 12 0z" fill={color} />
    </svg>
  );
}

export function Balloon({ className = "", color = "#FF786F", style }: DecoProps) {
  return (
    <svg viewBox="0 0 40 90" className={`${base} ${className}`} style={style} aria-hidden="true">
      <path d="M20 52c3 8-5 13 0 20s-4 12 0 18" stroke="#243453" strokeOpacity=".35" strokeWidth="1.4" fill="none" />
      <ellipse cx="20" cy="24" rx="17" ry="21" fill={color} />
      <path d="M16.5 44h7l-3.5 6z" fill={color} />
      <ellipse cx="13" cy="15" rx="4" ry="6.5" fill="#fff" opacity=".45" transform="rotate(-20 13 15)" />
    </svg>
  );
}

export function Flower({ className = "", color = "#FF786F", style }: DecoProps) {
  return (
    <svg viewBox="0 0 40 40" className={`${base} ${className}`} style={style} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10" rx="7" ry="9" fill={color} transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="6" fill="#FFD54A" />
    </svg>
  );
}

export function Rainbow({ className = "", style }: DecoProps) {
  return (
    <svg viewBox="0 0 200 104" className={`${base} ${className}`} style={style} aria-hidden="true">
      <path d="M8 100a92 92 0 0 1 184 0" fill="none" stroke="#FF786F" strokeWidth="14" strokeLinecap="round" />
      <path d="M26 100a74 74 0 0 1 148 0" fill="none" stroke="#FFD54A" strokeWidth="14" strokeLinecap="round" />
      <path d="M44 100a56 56 0 0 1 112 0" fill="none" stroke="#4CC9A0" strokeWidth="14" strokeLinecap="round" />
      <path d="M62 100a38 38 0 0 1 76 0" fill="none" stroke="#3264F5" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}

export function Sun({ className = "", style }: DecoProps) {
  return (
    <svg viewBox="0 0 60 60" className={`${base} ${className}`} style={style} aria-hidden="true">
      <g stroke="#FFD54A" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1="30" y1="4" x2="30" y2="11" transform={`rotate(${i * 45} 30 30)`} />
        ))}
      </g>
      <circle cx="30" cy="30" r="14" fill="#FFD54A" />
      <circle cx="25.5" cy="28" r="1.8" fill="#243453" />
      <circle cx="34.5" cy="28" r="1.8" fill="#243453" />
      <path d="M25 33.5q5 4 10 0" stroke="#243453" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Squiggle({ className = "", color = "#3264F5", style }: DecoProps) {
  return (
    <svg viewBox="0 0 100 20" className={`${base} ${className}`} style={style} aria-hidden="true">
      <path
        d="M3 10c8-9 16-9 24 0s16 9 24 0 16-9 24 0 14 8 22 0"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Blocks({ className = "", style }: DecoProps) {
  return (
    <svg viewBox="0 0 64 56" className={`${base} ${className}`} style={style} aria-hidden="true">
      <rect x="4" y="28" width="26" height="26" rx="6" fill="#3264F5" />
      <rect x="34" y="28" width="26" height="26" rx="6" fill="#FF786F" />
      <rect x="19" y="2" width="26" height="26" rx="6" fill="#FFD54A" transform="rotate(8 32 15)" />
      <text x="17" y="47" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff" fontFamily="inherit">А</text>
      <text x="47" y="47" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff" fontFamily="inherit">Ә</text>
      <text x="32" y="21" textAnchor="middle" fontSize="15" fontWeight="900" fill="#243453" fontFamily="inherit" transform="rotate(8 32 15)">Б</text>
    </svg>
  );
}

export function Dots({ className = "", color = "#3264F5", style }: DecoProps) {
  return (
    <svg viewBox="0 0 60 36" className={`${base} ${className}`} style={style} aria-hidden="true">
      {Array.from({ length: 15 }).map((_, i) => (
        <circle key={i} cx={6 + (i % 5) * 12} cy={6 + Math.floor(i / 5) * 12} r="2.6" fill={color} />
      ))}
    </svg>
  );
}

/** Волнистая граница между секциями. fill — цвет следующей секции. */
export function Wave({
  className = "",
  fill = "#EAF5FF",
  flip = false,
}: {
  className?: string;
  fill?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`${base} block h-6 w-full sm:h-10 ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 34c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v26H0z"
        fill={fill}
      />
    </svg>
  );
}
