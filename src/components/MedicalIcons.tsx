interface P {
  className?: string;
}

export function PulseHeart({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 27S4.8 20.2 4.8 12.9A5.9 5.9 0 0 1 16 9a5.9 5.9 0 0 1 11.2 3.9C27.2 20.2 16 27 16 27Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M8.6 16h4.2l1.9-4.2 2.6 8 2-3.8h4.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MedicalCross({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="5.5" y="5.5" width="21" height="21" rx="6" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
      <path d="M16 11v10M11 16h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function Stethoscope({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 6v6.5a4.6 4.6 0 0 0 9.2 0V6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M6.8 6h2.4M16.2 6h2.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M13.6 17.1v3.6a6 6 0 0 0 12 0v-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="25.6" cy="16.4" r="2.6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function HandHeart({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 14.8s-4.3-2.6-4.3-5.2a2.5 2.5 0 0 1 4.3-1.6 2.5 2.5 0 0 1 4.3 1.6c0 2.6-4.3 5.2-4.3 5.2Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M5 20.4c2.6-1 5.4-.6 7.6 1.1h3.9a2.3 2.3 0 0 1 0 4.6H12M5 20.4v8.1M5 20.4l6.2 3.2"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19 22.2l7.6-4.6" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}
