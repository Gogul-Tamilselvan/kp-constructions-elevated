export function Logo({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const fg = dark ? "#fff" : "#111827";
  return (
    <a href="/" aria-label="KP Constructions home" className={"inline-flex items-center gap-2.5 " + className}>
      <svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden>
        <rect x="1" y="1" width="38" height="38" rx="10" stroke={fg} strokeWidth="1.5" />
        <path d="M11 28V12h3v7l6-7h3.6l-6.2 7.2L24 28h-3.7l-5.1-6.6L14 23.2V28h-3z" fill={fg} />
        <path d="M26 28V12h5.4c3.2 0 5.2 1.9 5.2 4.9 0 3-2 4.9-5.2 4.9H29V28h-3zm3-8.6h2.2c1.5 0 2.4-.8 2.4-2.1 0-1.3-.9-2.1-2.4-2.1H29v4.2z" fill="url(#kpg)" />
        <defs>
          <linearGradient id="kpg" x1="26" y1="12" x2="38" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2387DB" />
            <stop offset="1" stopColor="#6DBE2E" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[19px] tracking-tight" style={{ color: fg }}>KP Constructions</span>
        <span className="text-[10.5px] uppercase tracking-[0.18em] text-muted-ink">Engineering · Build · Deliver</span>
      </span>
    </a>
  );
}
