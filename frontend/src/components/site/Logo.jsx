export const LogoMark = ({ className = "h-7 w-7" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="#1C3FA0" />
    <path d="M32 12 50 22.5v19L32 52 14 41.5v-19z" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M14 22.5 32 33l18-10.5M32 33v19" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" opacity=".55" />
    <circle cx="32" cy="33" r="4.5" fill="#fff" />
  </svg>
);

export const Logo = () => (
  <span className="flex items-center gap-2.5">
    <LogoMark />
    <span className="text-[19px] font-bold tracking-[-0.03em] leading-none">
      <span className="text-[#3D3D3D]">Pram</span>
      <span className="text-[#1C3FA0]">IQ</span>
    </span>
  </span>
);
