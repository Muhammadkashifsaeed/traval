"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { JourneyCTA } from "@/components/layout/journey-cta";
import { menuSections } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { createMenuAnimation } from "@/components/animations/menu-animations";
import { useGSAP } from "@/hooks/use-gsap";
import { gsap } from "@/lib/animations/gsap";

type FullScreenMenuProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function FullScreenMenu({ open, onClose, triggerRef }: FullScreenMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const savedBodyStyleRef = useRef<{ overflow: string; paddingRight: string } | null>(null);
  const [activeSectionId, setActiveSectionId] = useState("services");
  const pathname = usePathname();
  const activeSection = menuSections.find((section) => section.id === activeSectionId) ?? menuSections[0];

  const restoreBodyStyle = useCallback(() => {
    const saved = savedBodyStyleRef.current;
    if (!saved) return;
    document.body.style.overflow = saved.overflow;
    document.body.style.paddingRight = saved.paddingRight;
    savedBodyStyleRef.current = null;
  }, []);
  const restoreToggleFocus = useCallback(() => {
    restoreBodyStyle();
    triggerRef.current?.focus();
  }, [restoreBodyStyle, triggerRef]);

  useGSAP(() => {
    if (!menuRef.current) return;
    timelineRef.current = createMenuAnimation(menuRef.current, restoreToggleFocus);
    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, { scope: menuRef });

  useEffect(() => {
    const panel = menuRef.current;
    if (!panel || !timelineRef.current) return;

    if (open) {
      panel.style.visibility = "visible";
      panel.style.pointerEvents = "auto";
      timelineRef.current.play(0);
      requestAnimationFrame(() => closeButtonRef.current?.focus());
      return;
    }

    timelineRef.current.reverse();
  }, [open]);

  useEffect(() => () => restoreBodyStyle(), [restoreBodyStyle]);

  useEffect(() => {
    if (!open) return;
    savedBodyStyleRef.current = {
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    };
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )).filter((element) => element.offsetParent !== null);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const closeMenu = () => onClose();
  const activate = (id: string) => setActiveSectionId(id);

  return (
    <div
      aria-hidden={!open}
      aria-labelledby="menu-heading"
      aria-modal={open}
      className="fullscreen-menu"
      id="cinematic-menu"
      inert={!open}
      ref={menuRef}
      role="dialog"
      tabIndex={-1}
      onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
    >
      <div className="fullscreen-menu-inner">
        <div className="menu-topline">
          <p className="menu-overline" data-menu-support>Pilgrimage / destinations / flights / visas</p>
          <button aria-label="Close navigation menu" className="menu-close" onClick={closeMenu} ref={closeButtonRef} type="button">
            <span>Close</span>
            <span className="menu-close-mark" aria-hidden="true" />
          </button>
        </div>

        <div className="menu-content">
          <nav aria-label="Travel menu sections" className="menu-navigation">
            <h2 className="sr-only" id="menu-heading">Explore {siteConfig.brandName}</h2>
            {menuSections.map((section) => (
              <Link
                aria-current={pathname === section.href ? "page" : undefined}
                className={`menu-link ${activeSectionId === section.id ? "is-active" : ""}`}
                data-menu-link=""
                href={section.href}
                key={section.id}
                onClick={closeMenu}
                onFocus={() => activate(section.id)}
                onMouseEnter={() => activate(section.id)}
              >
                <span className="menu-link-title">{section.label}</span>
                <ArrowUpRight aria-hidden="true" className="menu-link-arrow" size={18} strokeWidth={1.3} />
              </Link>
            ))}
          </nav>

          <div className="menu-detail-column" data-menu-preview key={activeSection.id}>
            <div className="menu-detail-heading">
              <p className="menu-detail-kicker">{activeSection.label}</p>
              <Link className="menu-detail-all" href={activeSection.href} onClick={closeMenu}>View all <ArrowUpRight aria-hidden="true" size={14} /></Link>
            </div>
            <nav aria-label={`${activeSection.label} links`} className="menu-detail-links" id="menu-related-links">
              {activeSection.links.map((item) => (
                <Link className="menu-detail-link" data-menu-link="" href={item.href} key={`${item.href}-${item.label}`} onClick={closeMenu}>
                  <span className="menu-detail-copy">
                    <strong>{item.label}</strong>
                    {item.note && <small>{item.note}</small>}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="menu-detail-arrow" size={17} strokeWidth={1.3} />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="menu-bottomline">
          <div className="menu-contact" data-menu-support>
            <span className="menu-meta-label">A conversation begins here</span>
            {siteConfig.contactEmail && <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>}
          </div>
          <div className="menu-social" data-menu-support>
            <span className="menu-meta-label">Travel, with clear next steps</span>
            <span>Thoughtful travel / personal support</span>
          </div>
          <JourneyCTA className="menu-journey-cta" href="/booking" label="Plan / book your trip" onClick={closeMenu} />
        </div>
      </div>
    </div>
  );
}
