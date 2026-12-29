"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@/hooks/use-gsap";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import { HomeTravelScene } from "@/features/home/home-travel-scene";

const services = [
  { index: "01", eyebrow: "A journey of faith", title: "Hajj & Umrah", description: "Thoughtful pilgrimage planning, with guidance on the details to prepare before you travel.", labels: ["Pilgrimage planning", "Makkah & Madinah"], href: "/hajj-umrah" },
  { index: "02", eyebrow: "Across Asia", title: "Asia tours", description: "Explore a new city, coast or culture with a trip shaped around the places you want to see.", labels: ["Places to explore", "Trip planning"], href: "/asia-tours" },
  { index: "03", eyebrow: "Air ticketing", title: "Flight requests", description: "Share your route and dates to start a flight inquiry with clear next steps.", labels: ["Routes & dates", "Ticketing support"], href: "/flights" },
  { index: "04", eyebrow: "Travel-ready", title: "Visit visas", description: "Get help organizing a visit visa inquiry for destinations across the Gulf, Asia and beyond.", labels: ["Visit visa support", "Destination details"], href: "/visa-services" },
  { index: "05", eyebrow: "A stay to look forward to", title: "Hotel booking", description: "Tell us where you are going and what kind of stay will make the trip feel right.", labels: ["Stay preferences", "Hotel options"], href: "/hotel-booking" },
  { index: "06", eyebrow: "Travel with care", title: "Travel insurance", description: "Ask about travel insurance support as part of getting ready for your journey.", labels: ["Travel protection", "Insurance inquiry"], href: "/travel-insurance" },
  { index: "07", eyebrow: "Independent Gulf work", title: "GCC freelance visas", description: "Start an inquiry about freelance visa options and the requirements for your destination.", labels: ["GCC destinations", "Freelance visa"], href: "/gcc-freelance-visas" },
];

export function TravelServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneProgress = useRef(0);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useGSAP(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const slides = gsap.utils.toArray<HTMLElement>("[data-service-slide]", section);
    if (!slides.length) return;

    if (reduceMotion) {
      section.classList.add("home-services-static-list");
      return () => section.classList.remove("home-services-static-list");
    }

    const compact = window.matchMedia("(max-width: 760px)").matches;
    gsap.set(slides, { autoAlpha: 0, pointerEvents: "none" });
    gsap.set(slides[0], { autoAlpha: 1, pointerEvents: "auto" });

    const journey = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top+=78",
        end: () => `+=${(services.length - 1) * window.innerHeight * (compact ? 0.72 : 0.9)}`,
        scrub: compact ? 0.9 : 1.1,
        pin: stage,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          sceneProgress.current = self.progress;
          const next = Math.min(Math.round(self.progress * (services.length - 1)), services.length - 1);
          setActive((current) => current === next ? current : next);
        },
      },
    });

    slides.forEach((slide, index) => {
      if (index === 0) return;
      const previous = slides[index - 1];
      const copy = slide.querySelectorAll<HTMLElement>(".home-service-copy > *");
      const at = index - 1;
      journey.to(previous, { autoAlpha: 0, pointerEvents: "none", duration: 0.32, ease: "power1.inOut" }, at);
      journey.fromTo(slide, { autoAlpha: 0, pointerEvents: "none" }, { autoAlpha: 1, pointerEvents: "auto", duration: 0.48, ease: "power1.inOut" }, at + 0.18);
      if (copy.length) journey.fromTo(copy, { y: compact ? 18 : 26, autoAlpha: 0, filter: compact ? "blur(4px)" : "blur(7px)" }, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.55, stagger: 0.045, ease: "power2.out" }, at + 0.2);
    });

    const progress = section.querySelector<HTMLElement>("[data-services-progress]");
    if (progress) journey.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: services.length - 1, ease: "none" }, 0);
    return journey;
  }, { scope: sectionRef, dependencies: [reduceMotion] });

  const goToService = (index: number) => {
    const trigger = ScrollTrigger.getAll().find((item) => item.trigger === sectionRef.current);
    if (!trigger) {
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-service-slide]")[index]?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      setActive(index);
      return;
    }
    const progress = index / Math.max(services.length - 1, 1);
    window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="home-services-title" className="home-services" ref={sectionRef}>
      <div className="home-services-stage" ref={stageRef}>
        <div className="home-services-topline">
          <div>
            <p className="home-section-kicker">Pilgrimage / air tickets / visas / hotels / insurance</p>
            <h2 id="home-services-title">One place to plan your travel.</h2>
          </div>
          <Link className="home-section-link" href="/services">Explore our services <ArrowUpRight aria-hidden="true" size={15} /></Link>
        </div>

        <div className="home-services-journey">
          <div className="home-services-slides">
            {services.map((service, index) => (
              <article aria-label={`${service.index}: ${service.title}`} className={`home-service-slide ${index === active ? "is-active" : ""}`} data-service-slide key={service.index}>
                <div className="home-service-copy">
                  <p className="home-service-eyebrow"><span>{service.index}</span>{service.eyebrow}</p>
                  <h3>{service.title}</h3>
                  <p className="home-service-description">{service.description}</p>
                  <Link className="home-service-cta" href={service.href}>Explore this service <ArrowUpRight aria-hidden="true" size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <HomeTravelScene active={active} labels={services.map((service) => service.labels)} progressRef={sceneProgress} />

        <div className="home-services-controls">
          <div aria-hidden="true" className="home-services-progress"><span data-services-progress /></div>
          <div aria-label="Choose a travel service" className="home-services-nav" role="group">
            {services.map((service, index) => (
              <button aria-current={active === index ? "step" : undefined} aria-label={`Go to ${service.title}`} className={active === index ? "is-active" : ""} key={service.index} onClick={() => goToService(index)} type="button">
                <span>{service.index}</span>
              </button>
            ))}
          </div>
          <span className="home-services-current">{String(active + 1).padStart(2, "0")} <span>/ {String(services.length).padStart(2, "0")}</span></span>
        </div>
      </div>
    </section>
  );
}
