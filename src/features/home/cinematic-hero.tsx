"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { JourneyCTA } from "@/components/layout/journey-cta";
import { ResponsiveImage } from "@/components/media/responsive-image";
import { useGSAP } from "@/hooks/use-gsap";
import { gsap } from "@/lib/animations/gsap";
import { HeroTravelGlobe } from "@/features/home/hero-travel-globe";

const heroSlides = [
  { kind: "video", src: "/media/hero/amalfi-coast-travel.mp4", poster: "/media/hero/italian-coast-blue-hour.webp", label: "Amalfi Coast / Italy", alt: "A cinematic aerial view of the Amalfi coastline" },
  { kind: "image", src: "/media/services/umrah-makkah.webp", label: "Makkah / Hajj and Umrah", alt: "The Kaaba at Masjid al-Haram in Makkah" },
  { kind: "image", src: "/media/services/asia-kyoto.webp", label: "Kyoto / Japan", alt: "A traditional Kyoto lane beneath spring blossom" },
] as const;

export function CinematicHero() {
  const heroRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [manualVideoPlayback, setManualVideoPlayback] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const duration = activeSlide === 0 ? 12_000 : 4_200;
    const timer = window.setTimeout(() => {
      setPreviousSlide(activeSlide);
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused, reduceMotion]);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    if (activeSlide === 0 && !isPaused && (reduceMotion === false || manualVideoPlayback)) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [activeSlide, isPaused, manualVideoPlayback, reduceMotion]);

  function showSlide(nextSlide: number) {
    if (nextSlide === activeSlide) return;
    setPreviousSlide(activeSlide);
    setActiveSlide(nextSlide);
  }

  useGSAP(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveals = hero.querySelectorAll<HTMLElement>("[data-hero-reveal]");
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.fromTo(reveals, { autoAlpha: 0, x: (index) => index % 2 === 0 ? -14 : 14 }, { autoAlpha: 1, x: 0, duration: 0.48, stagger: 0.075 }, 0.18);
    return timeline;
  }, { scope: heroRef });

  return (
    <section aria-labelledby="home-hero-title" className="home-hero" ref={heroRef}>
      <div aria-hidden="true" className="home-hero-slides">
        {heroSlides.map((slide, index) => (
          slide.kind === "video" ? (
            <div
              aria-hidden="true"
              className={`home-hero-media home-hero-slide ${index === activeSlide ? "is-active" : index === previousSlide ? "is-leaving" : ""}`}
              key={slide.src}
            >
              <video
                className="home-hero-video"
                id="home-hero-video"
                loop
                muted
                playsInline
                poster={slide.poster}
                preload={index === activeSlide ? "auto" : "none"}
                ref={heroVideoRef}
                tabIndex={-1}
              >
                <source src={slide.src} type="video/mp4" />
              </video>
            </div>
          ) : (
            <ResponsiveImage
              alt={slide.alt}
              frameClassName={`home-hero-media home-hero-slide ${index === activeSlide ? "is-active" : index === previousSlide ? "is-leaving" : ""}`}
              imageClassName="home-hero-photo"
              key={slide.src}
              loading="lazy"
              sizes="100vw"
              src={slide.src}
            />
          )
        ))}
      </div>
      <HeroTravelGlobe />
      <div aria-hidden="true" className="home-hero-shade" />

      <div className="home-hero-inner">
        <p className="home-hero-eyebrow" data-hero-reveal>Hajj and Umrah / Tours / Visa support / Flights</p>
        <h1 id="home-hero-title">
          <span data-hero-reveal>Find your</span>
          <span data-hero-reveal><em>elsewhere.</em></span>
        </h1>
        <p className="home-hero-intro" data-hero-reveal>
          Plan a pilgrimage, explore Asia, ask about visa support or request flights. Start with the journey you have in mind.
        </p>
        <div className="home-hero-actions" data-hero-reveal>
          <JourneyCTA href="/booking" label="Plan / book your trip" />
          <Link className="home-hero-secondary" href="/services">
            Explore travel services <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </div>
      </div>

      <div className="home-hero-foot" data-hero-reveal>
        <span>Clear support, from the first hello</span>
        <span className="home-hero-foot-rule" aria-hidden="true" />
        <span>Travel shaped around your needs</span>
      </div>

      <button
        aria-label="Previous featured destination"
        className="home-hero-carousel-arrow home-hero-carousel-arrow-prev"
        onClick={() => showSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}
        type="button"
      >
        <ChevronLeft aria-hidden="true" size={19} />
      </button>
      <button
        aria-label="Next featured destination"
        className="home-hero-carousel-arrow home-hero-carousel-arrow-next"
        onClick={() => showSlide((activeSlide + 1) % heroSlides.length)}
        type="button"
      >
        <ChevronRight aria-hidden="true" size={19} />
      </button>

      <div aria-label="Featured destinations" className="home-hero-carousel-controls" role="group">
        <span className="home-hero-carousel-label">{heroSlides[activeSlide].label}</span>
        <div className="home-hero-carousel-actions">
          <div aria-label="Choose a featured destination" className="home-hero-carousel-dots" role="group">
            {heroSlides.map((slide, index) => (
              <button
                aria-label={`Show ${slide.label}`}
                aria-pressed={activeSlide === index}
                className={`home-hero-carousel-dot ${activeSlide === index ? "is-active" : ""}`}
                key={slide.src}
                onClick={() => showSlide(index)}
                type="button"
              />
            ))}
          </div>
          <button
            aria-controls="home-hero-video"
            aria-label={reduceMotion === true
              ? manualVideoPlayback ? "Pause hero video" : "Play hero video"
              : isPaused ? "Resume featured travel scenes" : "Pause featured travel scenes"}
            className="home-hero-carousel-toggle"
            onClick={() => {
              if (reduceMotion === true) {
                setManualVideoPlayback((playing) => !playing);
              } else {
                setIsPaused((paused) => !paused);
              }
            }}
            type="button"
          >
            {(reduceMotion === true ? manualVideoPlayback : !isPaused)
              ? <Pause aria-hidden="true" size={13} />
              : <Play aria-hidden="true" size={13} />}
          </button>
        </div>
      </div>
    </section>
  );
}
