/**
 * Генератор органических форм (SVG path) — считается один раз при сборке модуля.
 * r(θ) = r · (1 + Σ aₖ · sin(nₖ·θ + φₖ))
 */
type Harmonic = [n: number, amp: number, phase: number];

export function organicPath(harmonics: Harmonic[], size = 200, radius = 0.46, steps = 144): string {
  const c = size / 2;
  const r = size * radius;
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const k = harmonics.reduce((acc, [n, a, p]) => acc + a * Math.sin(n * t + p), 0);
    const x = c + r * (1 + k) * Math.cos(t);
    const y = c + r * (1 + k) * Math.sin(t);
    pts.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

/** Мягкое облако-капля */
export const SHAPE_SOFT = organicPath([[2, 0.05, 0.6], [3, 0.04, 1.8], [5, 0.015, 0.3]]);
/** Цветок/солнышко — волнистый круг */
export const SHAPE_FLOWER = organicPath([[8, 0.045, 0], [2, 0.03, 1.2]]);
/** Облачко с крупными «пузырями» */
export const SHAPE_CLOUD = organicPath([[6, 0.055, 0.4], [1, 0.02, 2], [3, 0.03, 0.7]]);
/** Асимметричная клякса */
export const SHAPE_BLOB = organicPath([[2, 0.08, 2.1], [3, 0.05, 0.4], [4, 0.025, 1.4]]);
/** Звёздочка-ромашка */
export const SHAPE_DAISY = organicPath([[5, 0.07, -Math.PI / 2], [10, 0.015, 0]]);
