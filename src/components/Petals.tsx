import { useEffect, useMemo, useState } from 'react';

interface PetalsProps {
  count?: number;
  className?: string;
  tone?: 'blush' | 'champagne' | 'mixed';
}

/** Slow, drifting petals. CSS transforms only — negligible cost. */
export default function Petals({ count = 14, className = '', tone = 'mixed' }: PetalsProps) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setEnabled(!mq.matches);
    const onChange = () => setEnabled(!mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const items = useMemo(() => {
    const colors =
      tone === 'blush'
        ? ['#f6c9d5', '#f3b6c6', '#fbe3ea']
        : tone === 'champagne'
          ? ['#f0dcb4', '#f7e6c4', '#e3b3a6']
          : ['#f6c9d5', '#f0dcb4', '#cbb9ec', '#fbe3ea'];
    return Array.from({ length: count }, (_, i) => ({
      left: `${(i * 97.3) % 100}%`,
      delay: (i * 1.37) % 16,
      duration: 16 + ((i * 3.7) % 14),
      size: 6 + ((i * 2.9) % 11),
      color: colors[i % colors.length],
      drift: (i % 2 === 0 ? 1 : -1) * (14 + ((i * 7) % 40)),
      opacity: 0.28 + ((i * 13) % 34) / 100,
      rotate: (i * 47) % 360,
    }));
  }, [count, tone]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((p, i) => (
        <span
          key={i}
          className="petal absolute top-[-8%] block"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.5,
            background: `radial-gradient(120% 80% at 30% 20%, ${p.color}, transparent 78%)`,
            borderRadius: '60% 20% 60% 20%',
            opacity: p.opacity,
            animationDelay: `${-p.delay}s`,
            animationDuration: `${p.duration}s`,
            ['--drift' as string]: `${p.drift}px`,
            ['--spin' as string]: `${p.rotate}deg`,
          }}
        />
      ))}
      <style>{`
        .petal {
          animation-name: petalFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          filter: blur(0.2px);
          box-shadow: 0 0 12px rgba(246,201,213,0.25);
        }
        @keyframes petalFall {
          0% { transform: translate3d(0, -10%, 0) rotate(var(--spin)); opacity: 0; }
          8% { opacity: 1; }
          50% { transform: translate3d(var(--drift), 55vh, 0) rotate(calc(var(--spin) + 180deg)); }
          92% { opacity: 0.85; }
          100% { transform: translate3d(calc(var(--drift) * -0.6), 112vh, 0) rotate(calc(var(--spin) + 360deg)); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .petal { animation: none !important; display: none; }
        }
      `}</style>
    </div>
  );
}
