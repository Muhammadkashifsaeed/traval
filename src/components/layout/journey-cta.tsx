"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { useGSAP } from "@/hooks/use-gsap";

type JourneyCTAProps = { href?: string; label?: string; className?: string; onClick?: () => void };

export function JourneyCTA({ href = "/booking", label = "Plan / book your trip", className = "", onClick }: JourneyCTAProps) {
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const element = ctaRef.current;
    if (!element || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    const moveX = gsap.quickTo(element, "x", { duration: 0.28, ease: "power3.out" });
    const moveY = gsap.quickTo(element, "y", { duration: 0.28, ease: "power3.out" });
    const onPointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      moveX(Math.max(-4, Math.min(4, (event.clientX - bounds.left - bounds.width / 2) * 0.08)));
      moveY(Math.max(-3, Math.min(3, (event.clientY - bounds.top - bounds.height / 2) * 0.08)));
    };
    const onPointerLeave = () => { moveX(0); moveY(0); };

    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerleave", onPointerLeave);
    return () => {
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
    };
  }, { scope: ctaRef });

  return (
    <Link className={`journey-cta ${className}`} href={href} onClick={onClick} ref={ctaRef}>
      <span>{label}</span>
      <span aria-hidden="true" className="journey-cta-arrow">↗</span>
    </Link>
  );
}
