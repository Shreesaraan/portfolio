export const LogoMark = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="7" className="fill-[hsl(var(--foreground))]" />
    <path
      d="M22 9H13a3.5 3.5 0 0 0 0 7h6a3.5 3.5 0 0 1 0 7h-9"
      fill="none"
      className="stroke-[hsl(var(--background))]"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="22" cy="9" r="2.6" className="fill-[hsl(var(--primary))]" />
    <circle cx="10" cy="23" r="2.6" className="fill-[hsl(var(--primary))]" />
  </svg>
);
