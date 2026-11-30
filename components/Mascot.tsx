/**
 * Авторские SVG-маскоты iBópe-3: девочка, мальчик, мишка и зайка.
 * Иллюстрации, а не фотографии — их можно смело использовать в любом месте сайта.
 */
type MascotProps = { className?: string; animated?: boolean; style?: React.CSSProperties };

const SKIN = "#FFDCC0";
const SKIN_SHADE = "#F5C3A0";
const INK = "#243453";

function Face({ cx = 80, cy = 86 }: { cx?: number; cy?: number }) {
  return (
    <g>
      {/* глаза */}
      <g className="origin-center" style={{ transformBox: "fill-box" }}>
        <ellipse cx={cx - 16} cy={cy + 2} rx="5.2" ry="6.4" fill={INK} />
        <ellipse cx={cx + 16} cy={cy + 2} rx="5.2" ry="6.4" fill={INK} />
        <circle cx={cx - 14.2} cy={cy - 0.6} r="1.9" fill="#fff" />
        <circle cx={cx + 17.8} cy={cy - 0.6} r="1.9" fill="#fff" />
      </g>
      {/* румянец */}
      <ellipse cx={cx - 27} cy={cy + 15} rx="7.5" ry="5" fill="#FF786F" opacity=".45" />
      <ellipse cx={cx + 27} cy={cy + 15} rx="7.5" ry="5" fill="#FF786F" opacity=".45" />
      {/* улыбка */}
      <path d={`M${cx - 9} ${cy + 16}q9 10 18 0z`} fill="#D9544B" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    </g>
  );
}

export function Girl({ className = "", animated = true, style }: MascotProps) {
  return (
    <svg viewBox="0 0 160 250" className={className} style={style} role="img" aria-hidden="true">
      {/* хвостики */}
      <circle cx="30" cy="80" r="17" fill="#6B3F2A" />
      <circle cx="130" cy="80" r="17" fill="#6B3F2A" />
      <circle cx="42" cy="70" r="6" fill="#FFD54A" />
      <circle cx="118" cy="70" r="6" fill="#FFD54A" />
      {/* ноги */}
      <g stroke={SKIN} strokeWidth="13" strokeLinecap="round">
        <line x1="66" y1="200" x2="64" y2="228" />
        <line x1="94" y1="200" x2="96" y2="228" />
      </g>
      <ellipse cx="61" cy="233" rx="12" ry="7" fill={INK} />
      <ellipse cx="99" cy="233" rx="12" ry="7" fill={INK} />
      {/* левая рука */}
      <path d="M58 146q-18 14-22 34" stroke={SKIN} strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* правая рука — машет */}
      <g
        className={animated ? "motion-desktop animate-sway" : ""}
        style={{ transformOrigin: "102px 146px" }}
      >
        <path d="M102 146q18-10 24-34" stroke={SKIN} strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="126" cy="110" r="8" fill={SKIN} />
      </g>
      {/* платье */}
      <path d="M60 134h40q6 0 8 6l16 56q2 8-6 8H42q-8 0-6-8l16-56q2-6 8-6z" fill="#FF786F" />
      <path d="M44 186h72" stroke="#fff" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M66 134q14 14 28 0" fill="#fff" />
      <circle cx="80" cy="160" r="5" fill="#FFD54A" />
      {/* голова */}
      <rect x="72" y="118" width="16" height="18" rx="7" fill={SKIN_SHADE} />
      <circle cx="80" cy="84" r="46" fill={SKIN} />
      {/* волосы */}
      <path d="M34 86c-4-34 18-54 46-54s50 20 46 54c-8-14-20-24-34-26 2 6 1 10-2 14-6-8-16-13-28-13-14 0-24 9-28 25z" fill="#6B3F2A" />
      {/* бантик */}
      <g transform="translate(104 38) rotate(18)">
        <path d="M0 0l-14-9v18zM0 0l14-9v18z" fill="#3264F5" />
        <circle r="4.5" fill="#FFD54A" />
      </g>
      <Face />
    </svg>
  );
}

export function Boy({ className = "", animated = true, style }: MascotProps) {
  return (
    <svg viewBox="0 0 160 250" className={className} style={style} role="img" aria-hidden="true">
      {/* ноги */}
      <g stroke={SKIN} strokeWidth="13" strokeLinecap="round">
        <line x1="66" y1="196" x2="64" y2="228" />
        <line x1="94" y1="196" x2="96" y2="228" />
      </g>
      <ellipse cx="61" cy="233" rx="12" ry="7" fill="#FF786F" />
      <ellipse cx="99" cy="233" rx="12" ry="7" fill="#FF786F" />
      {/* шорты */}
      <path d="M50 178h60l4 26q1 5-4 5H88l-8-12-8 12H50q-5 0-4-5z" fill={INK} />
      {/* руки */}
      <g
        className={animated ? "motion-desktop animate-sway" : ""}
        style={{ transformOrigin: "56px 146px", animationDelay: "-1.6s" }}
      >
        <path d="M56 146q-18-8-24-32" stroke={SKIN} strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="112" r="8" fill={SKIN} />
      </g>
      <path d="M104 146q16 14 20 34" stroke={SKIN} strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* футболка */}
      <path d="M58 134h44q8 0 10 8l4 40H44l4-40q2-8 10-8z" fill="#3264F5" />
      <path d="M44 142l-8 14 14 6M116 142l8 14-14 6" fill="#3264F5" />
      <path d="M80 148l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9-7-3.7-7 3.7 1.3-7.9-5.7-5.6 7.9-1.1z" fill="#FFD54A" />
      {/* голова */}
      <rect x="72" y="118" width="16" height="18" rx="7" fill={SKIN_SHADE} />
      <circle cx="34" cy="88" r="8" fill={SKIN} />
      <circle cx="126" cy="88" r="8" fill={SKIN} />
      <circle cx="80" cy="84" r="46" fill={SKIN} />
      {/* волосы */}
      <path d="M35 78c0-28 20-44 45-44 26 0 46 16 45 44-10-10-22-14-34-14l4-8c-10 4-20 7-34 8-10 1-18 6-26 14z" fill="#3B2A20" />
      <path d="M78 36c2-10 10-14 18-12-6 2-9 6-10 12z" fill="#3B2A20" />
      <Face />
    </svg>
  );
}

export function Bear({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden="true">
      <circle cx="20" cy="22" r="15" fill="#C98A5B" />
      <circle cx="80" cy="22" r="15" fill="#C98A5B" />
      <circle cx="20" cy="22" r="7" fill="#F2C29A" />
      <circle cx="80" cy="22" r="7" fill="#F2C29A" />
      <ellipse cx="50" cy="52" rx="40" ry="37" fill="#D99B6C" />
      <ellipse cx="50" cy="64" rx="17" ry="13" fill="#F6D5B6" />
      <ellipse cx="50" cy="58" rx="6" ry="4.5" fill={INK} />
      <path d="M44 67q6 5 12 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="46" r="4.5" fill={INK} />
      <circle cx="65" cy="46" r="4.5" fill={INK} />
      <circle cx="36.5" cy="44.5" r="1.4" fill="#fff" />
      <circle cx="66.5" cy="44.5" r="1.4" fill="#fff" />
      <ellipse cx="24" cy="60" rx="6" ry="4" fill="#FF786F" opacity=".45" />
      <ellipse cx="76" cy="60" rx="6" ry="4" fill="#FF786F" opacity=".45" />
    </svg>
  );
}

export function Bunny({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
      <ellipse cx="33" cy="28" rx="11" ry="27" fill="#fff" stroke="#F3D9DF" strokeWidth="2" transform="rotate(-10 33 28)" />
      <ellipse cx="67" cy="28" rx="11" ry="27" fill="#fff" stroke="#F3D9DF" strokeWidth="2" transform="rotate(10 67 28)" />
      <ellipse cx="33" cy="30" rx="5" ry="18" fill="#FFB8B2" transform="rotate(-10 33 30)" />
      <ellipse cx="67" cy="30" rx="5" ry="18" fill="#FFB8B2" transform="rotate(10 67 30)" />
      <ellipse cx="50" cy="72" rx="38" ry="34" fill="#fff" stroke="#F3D9DF" strokeWidth="2" />
      <circle cx="36" cy="66" r="4.5" fill={INK} />
      <circle cx="64" cy="66" r="4.5" fill={INK} />
      <circle cx="37.5" cy="64.5" r="1.4" fill="#fff" />
      <circle cx="65.5" cy="64.5" r="1.4" fill="#fff" />
      <path d="M46 76h8l-4 4z" fill="#FF786F" />
      <path d="M50 80q-4 6-9 3M50 80q4 6 9 3" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <ellipse cx="25" cy="80" rx="6" ry="4" fill="#FF786F" opacity=".45" />
      <ellipse cx="75" cy="80" rx="6" ry="4" fill="#FF786F" opacity=".45" />
    </svg>
  );
}
