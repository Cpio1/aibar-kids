import type { CSSProperties, SVGProps } from "react";

/**
 * Небольшие декоративные SVG-элементы «Маленьких исследователей».
 * Все элементы aria-hidden и не перехватывают клики.
 * Анимация — лёгкие CSS-keyframes (transform/opacity), отключаются при prefers-reduced-motion.
 */
type DecorProps = {
  className?: string;
  style?: CSSProperties;
  /** имя CSS-анимации: drift | bob | twinkle | spin | sway */
  anim?: "drift" | "bob" | "twinkle" | "spin" | "sway";
  delay?: number;
  duration?: number;
  color?: string;
};

function wrap({ className = "", style, anim, delay, duration }: DecorProps) {
  return {
    "aria-hidden": true as const,
    focusable: "false" as const,
    className: `pointer-events-none select-none ${anim ? `anim-${anim}` : ""} ${className}`,
    style: {
      ...(delay !== undefined ? { animationDelay: `${delay}s` } : null),
      ...(duration !== undefined ? { animationDuration: `${duration}s` } : null),
      ...style,
    } as CSSProperties,
  } satisfies SVGProps<SVGSVGElement>;
}

export function Cloud({ color = "#FFFFFF", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 120 64" {...wrap(p)}>
      <path
        d="M28 58C14 58 5 50 5 40c0-9 7-16 16-17 3-11 13-19 25-19 10 0 18 5 23 13 3-2 7-3 11-3 11 0 20 8 21 18 9 1 15 8 15 16 0 6-5 10-11 10H28Z"
        fill={color}
      />
      <path d="M30 50c-6 0-10-3-11-8" stroke="#79CBEA" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Star({ color = "#FFBD59", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 24 24" {...wrap(p)}>
      <path
        d="M12 2.6c.5 0 .9.3 1.1.7l2.2 4.6 5 .7c1 .1 1.4 1.4.7 2.1l-3.7 3.5.9 5c.2 1-.9 1.8-1.8 1.3L12 18.2l-4.5 2.4c-.9.5-2-.3-1.8-1.3l.9-5-3.7-3.6c-.7-.7-.3-2 .7-2.1l5-.7 2.2-4.6c.3-.4.7-.7 1.2-.7Z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkle({ color = "#8278DF", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 24 24" {...wrap(p)}>
      <path d="M12 1c.8 5.6 4.4 9.2 11 11-6.6 1.8-10.2 5.4-11 11-.8-5.6-4.4-9.2-11-11 6.6-1.8 10.2-5.4 11-11Z" fill={color} />
    </svg>
  );
}

export function Sun(p: DecorProps) {
  const rays = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg viewBox="0 0 100 100" {...wrap(p)}>
      <g className="origin-center">
        {rays.map((deg) => (
          <rect key={deg} x="47" y="4" width="6" height="16" rx="3" fill="#FFBD59" transform={`rotate(${deg} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="24" fill="#FFBD59" />
      <circle cx="50" cy="50" r="24" fill="url(#sunGlow)" />
      <circle cx="42" cy="47" r="2.6" fill="#293044" />
      <circle cx="58" cy="47" r="2.6" fill="#293044" />
      <path d="M42 56c4 4 12 4 16 0" stroke="#293044" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="37" cy="55" r="3.2" fill="#FF927C" opacity=".7" />
      <circle cx="63" cy="55" r="3.2" fill="#FF927C" opacity=".7" />
      <defs>
        <radialGradient id="sunGlow" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#FFF4D8" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFBD59" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Rainbow(p: DecorProps) {
  return (
    <svg viewBox="0 0 120 66" {...wrap(p)}>
      {[
        ["#FF927C", 54],
        ["#FFBD59", 44],
        ["#79CBEA", 34],
        ["#8278DF", 24],
      ].map(([c, r]) => (
        <path
          key={c}
          d={`M${60 - Number(r)} 62a${r} ${r} 0 0 1 ${Number(r) * 2} 0`}
          stroke={String(c)}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </svg>
  );
}

export function Pencil({ color = "#FF927C", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 120 28" {...wrap(p)}>
      <rect x="18" y="5" width="86" height="18" rx="4" fill={color} />
      <rect x="18" y="5" width="86" height="6" rx="3" fill="#fff" opacity=".3" />
      <rect x="96" y="5" width="16" height="18" rx="5" fill="#FFB3A5" />
      <rect x="92" y="5" width="6" height="18" fill="#D9D3C5" />
      <path d="M18 5 3 14l15 9V5Z" fill="#F7D9A8" />
      <path d="M8 11 3 14l5 3v-6Z" fill="#293044" />
    </svg>
  );
}

export function PaperPlane({ color = "#8278DF", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 64 48" {...wrap(p)}>
      <path d="M2 22 62 2 44 46 30 30 2 22Z" fill="#fff" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M62 2 30 30l-2 14 10-10" fill={color} fillOpacity=".25" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function Spiral({ color = "#79CBEA", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 60 60" {...wrap(p)}>
      <path
        d="M30 30c0-3 3-4 5-2s1 7-3 8-9-2-9-7 5-11 11-10 12 6 11 13-7 14-15 14-16-7-16-16 8-19 19-19"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Drop({ color = "#79CBEA", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 24 32" {...wrap(p)}>
      <path d="M12 2C9 8 3 14 3 20.5 3 26 7 30 12 30s9-4 9-9.5C21 14 15 8 12 2Z" fill={color} />
      <ellipse cx="8.5" cy="20" rx="2" ry="3.5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function Squiggle({ color = "#FF927C", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 120 20" {...wrap(p)}>
      <path
        d="M3 10c9-10 18-10 27 0s18 10 27 0 18-10 27 0 18 10 27 0"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Dots({ color = "#FFBD59", ...p }: DecorProps) {
  return (
    <svg viewBox="0 0 60 40" {...wrap(p)}>
      {[
        [6, 8],
        [22, 4],
        [38, 10],
        [54, 6],
        [12, 26],
        [30, 30],
        [48, 24],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.5 : 2.5} fill={color} />
      ))}
    </svg>
  );
}

/* ——— Еда (для раздела «Питание») ——— */

export function Apple(p: DecorProps) {
  return (
    <svg viewBox="0 0 48 52" {...wrap(p)}>
      <path d="M24 14c-6-4-18-3-20 9-2 13 7 27 14 27 3 0 4-1.5 6-1.5s3 1.5 6 1.5c7 0 16-14 14-27-2-12-14-13-20-9Z" fill="#FF927C" />
      <path d="M12 22c1-4 4-6 7-6" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M24 14c0-5 1-8 4-11" stroke="#8A5A2B" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M27 9c3-5 9-6 13-4-2 5-8 7-13 4Z" fill="#7BC67E" />
    </svg>
  );
}

export function Carrot(p: DecorProps) {
  return (
    <svg viewBox="0 0 40 60" {...wrap(p)}>
      <path d="M20 58c-3 0-12-30-11-38 1-5 5-7 11-7s10 2 11 7c1 8-8 38-11 38Z" fill="#FFBD59" />
      <path d="M13 24h6M15 33h5M17 42h4" stroke="#E0952B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20 14c-2-6-7-9-11-9 1 5 5 9 11 9Zm0 0c2-6 7-9 11-9-1 5-5 9-11 9Zm0 0c0-6 0-10 0-12" stroke="#5DB461" strokeWidth="3" fill="#7BC67E" strokeLinecap="round" />
    </svg>
  );
}

export function Pear(p: DecorProps) {
  return (
    <svg viewBox="0 0 44 56" {...wrap(p)}>
      <path d="M22 10c-5 0-7 5-7 10 0 4-9 9-9 20 0 9 7 14 16 14s16-5 16-14c0-11-9-16-9-20 0-5-2-10-7-10Z" fill="#B9DC72" />
      <path d="M12 38c0-4 2-7 4-9" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M22 10c0-4 1-6 3-8" stroke="#8A5A2B" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 6c3-3 8-3 10-1-3 3-7 3-10 1Z" fill="#5DB461" />
    </svg>
  );
}

export function Broccoli(p: DecorProps) {
  return (
    <svg viewBox="0 0 48 52" {...wrap(p)}>
      <path d="M20 30h8l3 19c0 2-2 3-4 3h-6c-2 0-4-1-4-3l3-19Z" fill="#A8D58B" />
      <circle cx="14" cy="20" r="9" fill="#5DB461" />
      <circle cx="34" cy="20" r="9" fill="#5DB461" />
      <circle cx="24" cy="13" r="10" fill="#6CC070" />
      <circle cx="24" cy="25" r="8" fill="#5DB461" />
      <circle cx="20" cy="10" r="2.5" fill="#fff" opacity=".35" />
    </svg>
  );
}

export function Strawberry(p: DecorProps) {
  return (
    <svg viewBox="0 0 40 48" {...wrap(p)}>
      <path d="M20 46C10 40 3 30 4 20c1-6 6-8 16-8s15 2 16 8c1 10-6 20-16 26Z" fill="#FF7A66" />
      {[
        [13, 22],
        [20, 20],
        [27, 22],
        [16, 30],
        [24, 30],
        [20, 38],
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.2" ry="1.8" fill="#FFE3A8" />
      ))}
      <path d="M8 13c4 3 8 1 12-2 4 3 8 5 12 2-3-3-6-6-12-6S11 10 8 13Z" fill="#5DB461" />
    </svg>
  );
}

export function PlateWithCutlery(p: DecorProps & { label?: string }) {
  const { label, ...rest } = p;
  return (
    <svg viewBox="0 0 240 200" {...wrap(rest)}>
      {/* вилка */}
      <g fill="#79CBEA">
        <rect x="14" y="40" width="10" height="130" rx="5" />
        <rect x="6" y="20" width="5" height="42" rx="2.5" />
        <rect x="16.5" y="20" width="5" height="42" rx="2.5" />
        <rect x="27" y="20" width="5" height="42" rx="2.5" />
        <path d="M6 58h26c0 10-5 16-13 16S6 68 6 58Z" />
      </g>
      {/* ложка */}
      <g fill="#8278DF">
        <ellipse cx="222" cy="44" rx="14" ry="22" />
        <rect x="217" y="56" width="10" height="118" rx="5" />
      </g>
      {/* тарелка */}
      <circle cx="120" cy="100" r="86" fill="#FFFFFF" />
      <circle cx="120" cy="100" r="86" fill="none" stroke="#FFBD59" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
      <circle cx="120" cy="100" r="64" fill="#FFF5E2" />
      <circle cx="120" cy="100" r="64" fill="none" stroke="#FFE2AE" strokeWidth="3" />
      {label ? (
        <text
          x="120"
          y="124"
          textAnchor="middle"
          fontFamily="inherit"
          fontWeight="900"
          fontSize="72"
          fill="#293044"
        >
          {label}
        </text>
      ) : null}
    </svg>
  );
}
