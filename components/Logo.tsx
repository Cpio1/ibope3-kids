type Props = { className?: string; tone?: "dark" | "light"; compact?: boolean };

/** Логотип iBópe-3: значок-облачко + словесный знак. */
export default function Logo({ className = "", tone = "dark", compact = false }: Props) {
  const text = tone === "light" ? "#FFFFFF" : "#243453";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" aria-hidden="true">
        <rect width="48" height="48" rx="15" fill="#3264F5" />
        <path d="M0 37c7-5 15-5 24 0s17 5 24 0v4c0 4-3 7-7 7H7c-4 0-7-3-7-7z" fill="#FF786F" />
        <circle cx="15.5" cy="12.5" r="4.6" fill="#FFD54A" />
        <rect x="11.3" y="19.5" width="8.4" height="18" rx="4.2" fill="#fff" />
        <path
          d="M25.5 17c2-2 4.6-3 7.3-3 4.2 0 7.1 2.3 7.1 5.7 0 2-1 3.5-2.8 4.4 2.3.8 3.6 2.6 3.6 5 0 3.9-3.3 6.7-8 6.7-3.1 0-5.8-1.1-7.7-3.2l2.7-3.2c1.3 1.3 3 2 4.7 2 1.8 0 3-.9 3-2.3 0-1.6-1.4-2.4-3.8-2.4h-1.8v-3.8h1.6c2.1 0 3.3-.8 3.3-2.2 0-1.2-1-2-2.5-2-1.4 0-2.8.6-4 1.7z"
          fill="#fff"
        />
      </svg>
      {!compact && (
        <span className="text-[1.35rem] font-black leading-none tracking-tight sm:text-[1.5rem]" style={{ color: text }}>
          iB<span className="text-coral">ó</span>pe<span className="text-sun">-</span>
          <span className={tone === "light" ? "text-sun" : "text-brand"}>3</span>
        </span>
      )}
    </span>
  );
}
