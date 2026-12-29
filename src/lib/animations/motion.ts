import type { Variants } from "framer-motion";

export const editorialReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.64, ease: [0.22, 1, 0.36, 1] } },
};

export const reducedMotionTransition = { duration: 0.01, ease: "linear" as const };

export const routeMotionTransition = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1] as const,
};
