interface BloomProps {
  className?: string;
  stroke?: string;
  opacity?: number;
  delay?: number;
}

const petal = (r: number, w: number) =>
  `M0 ${-r * 0.16} C ${w} ${-r * 0.42}, ${w * 0.92} ${-r * 0.94}, 0 ${-r} C ${-w * 0.92} ${-r * 0.94}, ${-w} ${-r * 0.42}, 0 ${-r * 0.16} Z`;

/** Fine line-art blossom — six slender petals with a stamen centre. */
export function Bloom({ className = '', stroke = 'currentColor', opacity = 0.55, delay = 0 }: BloomProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" style={{ opacity }}>
      <g stroke={stroke} fill="none" strokeWidth="0.75" strokeLinejoin="round" transform="translate(100 100)">
        <g className="bloom-spin" style={{ animationDelay: `${delay}ms`, transformOrigin: '0px 0px' }}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path key={deg} d={petal(62, 23)} transform={`rotate(${deg})`} opacity="0.9" />
          ))}
        </g>
      </g>
      <g stroke={stroke} fill="none" strokeWidth="0.7">
        <circle cx="100" cy="100" r="12" opacity="0.85" />
        {[0, 72, 144, 216, 288].map((d) => (
          <line
            key={d}
            x1="100"
            y1="100"
            x2={100 + 10 * Math.cos(((d - 90) * Math.PI) / 180)}
            y2={100 + 10 * Math.sin(((d - 90) * Math.PI) / 180)}
            opacity="0.7"
          />
        ))}
        <circle cx="100" cy="100" r="3.4" fill={stroke} stroke="none" opacity="0.55" />
      </g>
    </svg>
  );
}

/** Botanical corner: two curving stems, tapered leaves, and small blossoms. */
export function FloralCorner({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      aria-hidden="true"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <defs>
        <linearGradient id="floralLine" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f7e6c4" stopOpacity="0.15" />
          <stop offset="45%" stopColor="#f6c9d5" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#e8d3f7" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="leafFill" x1="0" y1="1" x2="0.6" y2="0">
          <stop offset="0%" stopColor="#e6b9cd" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#f7e6c4" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <g stroke="url(#floralLine)" fill="none" strokeWidth="1.1" strokeLinecap="round">
        {/* main stem */}
        <path d="M8 314C74 276 106 214 118 138c6-40 22-66 46-84" />
        {/* secondary stem */}
        <path d="M8 314C78 296 132 268 176 212c26-34 56-46 92-44" opacity="0.7" />
        {/* buds */}
        <path d="M118 138c-18-2-34-14-42-32" opacity="0.55" />
        <path d="M176 212c-16-20-22-42-16-64" opacity="0.5" />
      </g>

      {/* tapered leaves */}
      <g fill="url(#leafFill)" stroke="url(#floralLine)" strokeWidth="0.8" strokeLinejoin="round">
        <path d="M96 232c-30-2-52-20-62-46 30 2 56 20 62 46Z" />
        <path d="M120 186c26-10 44-34 46-62-26 10-44 34-46 62Z" opacity="0.85" />
        <path d="M104 268c28 2 52-12 64-36-28-2-54 10-64 36Z" opacity="0.7" />
        <path d="M172 240c-24-12-34-34-32-58 22 14 34 36 32 58Z" opacity="0.75" />
        <path d="M222 196c22-4 38-20 42-42-22 4-38 20-42 42Z" opacity="0.6" />
      </g>

      {/* blossoms */}
      <g stroke="url(#floralLine)" fill="rgba(255,255,255,0.035)" strokeWidth="0.7">
        {[
          { x: 164, y: 54, s: 1 },
          { x: 96, y: 138, s: 0.72 },
          { x: 268, y: 168, s: 0.58 },
          { x: 214, y: 118, s: 0.42 },
        ].map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
            {[0, 72, 144, 216, 288].map((d) => (
              <path key={d} d={petal(20, 7)} transform={`rotate(${d})`} />
            ))}
            <circle r="3.6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Horizontal botanical divider. */
export function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 24" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="0.85" strokeLinecap="round">
        <path d="M2 12h44M114 12h44" opacity="0.5" />
        <path d="M46 12c8-4 16-6 26-6M114 12c-8-4-16-6-26-6" opacity="0.65" />
        <path d="M58 12c4-5 8-7 12-8-2 5-6 8-12 8ZM102 12c-4-5-8-7-12-8 2 5 6 8 12 8Z" opacity="0.5" />
        <path d="M58 12c-4 4-8 5-12 5 2-4 6-6 12-5ZM102 12c4 4 8 5 12 5-2-4-6-6-12-5Z" opacity="0.35" />
      </g>
      <g stroke="currentColor" fill="none" strokeWidth="0.8" transform="translate(80 12)">
        {[0, 72, 144, 216, 288].map((d) => (
          <ellipse key={d} cx="0" cy="-4.6" rx="1.9" ry="4.4" transform={`rotate(${d})`} opacity="0.9" />
        ))}
        <circle cx="0" cy="0" r="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** Inline butterfly mark. */
export function TinyButterfly({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M23 22C18 12 9 6 4 8c-4 2-2 12 4 16-5 1-6 9-1 12 5 3 14-3 18-12Z" opacity="0.9" />
        <path d="M25 22C30 12 39 6 44 8c4 2 2 12-4 16 5 1 6 9 1 12-5 3-14-3-18-12Z" opacity="0.9" />
      </g>
      <ellipse cx="24" cy="23" rx="1.4" ry="9" fill="currentColor" opacity="0.75" />
      <path d="M24 14c-2-3-4-4-5-6M24 14c2-3 4-4 5-6" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  );
}
