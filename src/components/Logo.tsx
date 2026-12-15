export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M16 3 4 28h5.2L16 13.4 22.8 28H28L16 3Z" />
      <path d="M10.5 22h11" />
      <circle cx="16" cy="9.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="font-display text-[15px] font-semibold uppercase tracking-[0.5em] text-[#e8eef3]">Astral</span>
    </span>
  );
}
