import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { siteConfig } from "@/config/site";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Destinations", href: "/destinations" },
      { label: "Hajj and Umrah", href: "/hajj-umrah" },
      { label: "Asia tours", href: "/asia-tours" },
      { label: "Journeys", href: "/journeys" },
    ],
  },
  {
    title: "Travel services",
    links: [
      { label: "All services", href: "/services" },
      { label: "Visa assistance", href: "/visa-services" },
      { label: "Flight requests", href: "/flights" },
      { label: "Hotel booking", href: "/hotel-booking" },
      { label: "Travel insurance", href: "/travel-insurance" },
      { label: "GCC freelance visas", href: "/gcc-freelance-visas" },
      { label: "Plan / book", href: "/booking" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Our story", href: "/our-story" },
      { label: "Travel journal", href: "/journal" },
      { label: "Get in touch", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand-column">
          <span className="site-footer-eyebrow">Thoughtful travel / personal support</span>
          <Link aria-label={`${siteConfig.brandName} home`} className="site-footer-brand" href="/"><BrandLogo brandName={siteConfig.brandName} variant="footer" /></Link>
          <p>Hajj and Umrah, flights, stays, tours and visa inquiries, planned around the details that matter to you.</p>
          <Link className="site-footer-cta" href="/booking">Plan / book a journey <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} /></Link>
        </div>
        {footerGroups.map((group) => (
          <nav aria-label={group.title} className="site-footer-group" key={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <Link className="site-footer-group-link" href={link.href} key={link.href}>
                <span>{link.label}</span><ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.4} />
              </Link>
            ))}
          </nav>
        ))}
        <div className="site-footer-note">
          <span>Travel, with clear next steps.</span>
          <span>Pilgrimage / tours / flights / hotels / insurance / visas</span>
        </div>
      </div>
      <div className="site-footer-bottom">
        <Link href="/">Copyright {new Date().getFullYear()} {siteConfig.brandName}</Link>
        <span>Travel planning and inquiry support</span>
      </div>
    </footer>
  );
}
