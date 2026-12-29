"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FullScreenMenu } from "@/components/layout/full-screen-menu";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-menu-open" : ""}`}>
        <div className="site-header-inner">
          <Link aria-label={`${siteConfig.brandName} home`} className="site-wordmark" href="/">
            <span>{siteConfig.brandName}</span>
            <span className="site-wordmark-note">Private travel, considered</span>
          </Link>
          <div className="site-header-actions">
            <MobileNavigation buttonRef={toggleRef} open={menuOpen} onToggle={() => setMenuOpen((value) => !value)} />
          </div>
        </div>
      </header>
      <FullScreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} triggerRef={toggleRef} />
    </>
  );
}
