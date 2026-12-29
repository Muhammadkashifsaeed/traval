"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { reducedMotionTransition, routeMotionTransition } from "@/lib/animations/motion";

export function RouteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="route-motion-shell"
        exit={{ opacity: 0, y: reduceMotion ? 0 : -3 }}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 5 }}
        key={pathname}
        transition={reduceMotion ? reducedMotionTransition : routeMotionTransition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
