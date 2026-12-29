"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const introDuration = 640;

export function SiteLoadingMotion() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(true);
  const [navigationFromPath, setNavigationFromPath] = useState<string | null>(null);
  const isNavigating = navigationFromPath === pathname;

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), reduceMotion ? 0 : introDuration);
    let navigationTimer = 0;

    const startNavigation = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;

      setNavigationFromPath(pathname);
      window.clearTimeout(navigationTimer);
      navigationTimer = window.setTimeout(() => setNavigationFromPath(null), 5000);
    };

    const startHistoryNavigation = () => {
      setNavigationFromPath(pathname);
      window.clearTimeout(navigationTimer);
      navigationTimer = window.setTimeout(() => setNavigationFromPath(null), 5000);
    };

    document.addEventListener("click", startNavigation, true);
    window.addEventListener("popstate", startHistoryNavigation);

    return () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(navigationTimer);
      document.removeEventListener("click", startNavigation, true);
      window.removeEventListener("popstate", startHistoryNavigation);
    };
  }, [pathname, reduceMotion]);

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            aria-hidden="true"
            className="site-intro-loader"
            exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.36, ease: "easeOut" } }}
            initial={{ opacity: 1 }}
          >
            <motion.div
              className="site-intro-loader-inner"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="site-intro-loader-mark">
                <span className="site-intro-loader-orbit" />
                <span className="site-intro-loader-orbit site-intro-loader-orbit-secondary" />
                <span className="site-intro-loader-core" />
              </span>
              <span className="site-intro-loader-brand">TIME PY TRAVEL</span>
              <span className="site-intro-loader-rule"><span /></span>
              <span className="site-intro-loader-caption">Journeys begin here</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isNavigating && !showIntro && (
          <motion.div
            aria-hidden="true"
            className="site-navigation-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.22, ease: "easeOut" } }}
          >
            <span className="site-navigation-loader-segment" />
          </motion.div>
        )}
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">{isNavigating ? "Loading page" : ""}</span>
    </>
  );
}
