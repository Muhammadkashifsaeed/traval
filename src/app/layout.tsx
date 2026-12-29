import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RouteMotion } from "@/components/ui/route-motion";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SiteLoadingMotion } from "@/components/ui/site-loading-motion";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteConfig.url ? new URL(siteConfig.url) : undefined,
  title: {
    default: `${siteConfig.brandName} — Private Travel, Considered`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: "Request air tickets, Umrah travel, hotel booking, travel insurance, worldwide visit visa assistance and GCC freelance visa guidance.",
  keywords: ["travel agency", "Umrah travel", "Hajj travel", "flight booking", "hotel booking", "visit visa assistance", "GCC freelance visa", "Asia tours"],
  applicationName: siteConfig.brandName,
  publisher: siteConfig.brandName,
  creator: siteConfig.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — Travel, considered`,
    description: "Plan pilgrimage travel, flights, stays, Asia tours and visa inquiries with one considered travel team.",
    images: siteConfig.url ? [{ url: "/media/hero/italian-coast-blue-hour.webp", alt: "A considered journey along the Italian coast at blue hour" }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — Travel, considered`,
    description: "Plan pilgrimage travel, flights, stays, Asia tours and visa inquiries with one considered travel team.",
    images: siteConfig.url ? ["/media/hero/italian-coast-blue-hour.webp"] : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#111714", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body id="top" suppressHydrationWarning><ScrollProgress /><SiteLoadingMotion /><SiteHeader /><RouteMotion>{children}</RouteMotion><SiteFooter /><WhatsAppFloat /></body></html>;
}
