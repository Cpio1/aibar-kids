import type { Transition, Variants } from "framer-motion";

/** Slow in & slow out */
export const ease = [0.22, 1, 0.36, 1] as const;

export const spring: Transition = { type: "spring", stiffness: 420, damping: 22 };
export const softSpring: Transition = { type: "spring", stiffness: 180, damping: 18 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Pose to pose + follow through: небольшое «перелётное» масштабирование */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.86, rotate: -4 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 220, damping: 14 } },
};

export const stagger = (step = 0.1, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Snappy feedback: anticipation + squash & stretch */
export const pressable = {
  whileHover: { y: -2, scale: 1.03 },
  whileTap: { scaleX: 1.06, scaleY: 0.92, y: 0 },
  transition: spring,
};
