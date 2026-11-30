/** Плавный волнистый переход между секциями. `fill` — цвет следующей секции. */
export function Wave({
  fill,
  flip = false,
  variant = 0,
  className = "",
}: {
  fill: string;
  flip?: boolean;
  variant?: 0 | 1 | 2;
  className?: string;
}) {
  const paths = [
    "M0 40C120 10 240 4 360 18s240 40 360 30 240-40 360-36 240 26 360 22V64H0Z",
    "M0 30c180 26 300 30 450 12S720 0 870 10s270 36 570 24V64H0Z",
    "M0 44c90-20 200-34 320-22s210 34 330 30 220-36 350-38 260 18 440 24V64H0Z",
  ];
  return (
    <div aria-hidden className={`pointer-events-none relative h-8 w-full overflow-hidden leading-none sm:h-12 lg:h-14 ${flip ? "rotate-180" : ""} ${className}`}>
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={paths[variant]} fill={fill} />
      </svg>
    </div>
  );
}
