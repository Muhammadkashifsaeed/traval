import { gsap } from "@/lib/animations/gsap";

export function createMenuAnimation(root: HTMLElement, onClosed: () => void) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reduceMotion ? 0.01 : undefined;
  const links = root.querySelectorAll<HTMLElement>("[data-menu-link]");
  const preview = root.querySelector<HTMLElement>("[data-menu-preview]");
  const supporting = root.querySelectorAll<HTMLElement>("[data-menu-support]");

  return gsap.timeline({
    paused: true,
    onReverseComplete: () => {
      root.style.visibility = "hidden";
      root.style.pointerEvents = "none";
      onClosed();
    },
  })
    .fromTo(root, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: duration ?? 0.62, ease: "power4.inOut" })
    .fromTo(links, { autoAlpha: 0, y: reduceMotion ? 0 : 18 }, { autoAlpha: 1, y: 0, duration: duration ?? 0.42, stagger: reduceMotion ? 0 : 0.035, ease: "power3.out" }, ">")
    .fromTo(preview, { autoAlpha: 0, scale: reduceMotion ? 1 : 1.025 }, { autoAlpha: 1, scale: 1, duration: duration ?? 0.55, ease: "power2.out" }, "<0.08")
    .fromTo(supporting, { autoAlpha: 0, y: reduceMotion ? 0 : 6 }, { autoAlpha: 1, y: 0, duration: duration ?? 0.34, stagger: reduceMotion ? 0 : 0.045, ease: "power2.out" }, "<0.12");
}
