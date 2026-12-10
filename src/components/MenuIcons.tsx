export function Close({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function TinyButterflyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M23 22C18 12 9 6 4 8c-4 2-2 12 4 16-5 1-6 9-1 12 5 3 14-3 18-12Z" opacity="0.85" />
        <path d="M25 22C30 12 39 6 44 8c4 2 2 12-4 16 5 1 6 9 1 12-5 3-14-3-18-12Z" opacity="0.85" />
      </g>
      <ellipse cx="24" cy="23" rx="1.3" ry="8" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
