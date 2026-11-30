import type { CSSProperties } from "react";

/** Органическая SVG-форма как фон блока. Контент кладётся поверх. */
export function ShapeBg({
  d,
  fill,
  stroke,
  dashed = false,
  className = "",
  style,
}: {
  d: string;
  fill: string;
  stroke?: string;
  dashed?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`} style={style}>
      <path
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 2 : 0}
        strokeDasharray={dashed ? "4 6" : undefined}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
