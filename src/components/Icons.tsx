interface IconProps {
  className?: string;
  strokeWidth?: number;
}

const base = (className?: string) => `shrink-0 ${className ?? ''}`;

export function Sparkle({ className, strokeWidth = 1.2 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M12 2.5c1.4 5.2 3.8 7.6 9 9-5.2 1.4-7.6 3.8-9 9-1.4-5.2-3.8-7.6-9-9 5.2-1.4 7.6-3.8 9-9Z" fill="currentColor" opacity="0.9" />
      <path d="M18.5 2v3.2M17 3.6h3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

export function Play({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={base(className)} aria-hidden="true">
      <path d="M8.2 5.4c0-.9 1-1.5 1.8-1L19 10.7c.8.5.8 1.7 0 2.2L10 19.6c-.8.5-1.8-.1-1.8-1V5.4Z" fill="currentColor" />
    </svg>
  );
}

export function Pause({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={base(className)} aria-hidden="true">
      <rect x="6.4" y="4.6" width="4" height="14.8" rx="1.6" fill="currentColor" />
      <rect x="13.6" y="4.6" width="4" height="14.8" rx="1.6" fill="currentColor" />
    </svg>
  );
}

export function Volume({ className, muted = false }: IconProps & { muted?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M4 9.6h3L11.6 6v12L7 14.4H4V9.6Z" fill="currentColor" opacity="0.9" />
      {muted ? (
        <path d="M15.5 9.5l5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      ) : (
        <>
          <path d="M15 9c1.2 1.4 1.2 4.6 0 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.8 6.8c2.3 2.8 2.3 7.6 0 10.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </>
      )}
    </svg>
  );
}

export function Close({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowLeft({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Heart({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path
        d="M12 20.3S4.2 15.4 4.2 10.2A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 7.8 2.9c0 5.2-7.8 10.1-7.8 10.1Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScrollCue({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 40" fill="none" className={base(className)} aria-hidden="true">
      <rect x="6.5" y="1" width="11" height="22" rx="5.5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <circle cx="12" cy="7" r="1.6" fill="currentColor">
        <animate attributeName="cy" values="6;16;6" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.2;0.9" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <path d="M12 28v8M8.6 33.6 12 37l3.4-3.4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}
