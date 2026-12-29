import Image from "next/image";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { InquiryForm } from "@/features/contact/inquiry-form";
import { siteConfig } from "@/config/site";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact our travel team",
  description: "Contact Time Py Travel about Hajj and Umrah, Asia tours, flight tickets, hotel stays or visa assistance. Share your destination and preferred dates.",
  path: "/contact",
  keywords: ["contact travel agency", "travel inquiry", "Umrah inquiry", "flight booking inquiry", "visa assistance", "hotel booking"],
});

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section aria-labelledby="contact-title" className="contact-hero">
        <Image alt="" className="contact-hero-image" fill priority sizes="100vw" src="/media/destinations/maldives/baa-atoll.webp" />
        <div aria-hidden="true" className="contact-hero-shade" />
        <EditorialReveal className="contact-hero-content" direction="left">
          <p className="editorial-eyebrow">Contact and travel inquiries</p>
          <h1 id="contact-title">Tell us what<br /><em>you are planning.</em></h1>
          <p>Choose a service and share your destination, dates and questions. The form prepares a message in your email app for you to review and send.</p>
          <Link className="editorial-scroll-link" href="#inquiry"><span>Open the inquiry form</span><ArrowDown aria-hidden="true" size={15} strokeWidth={1.5} /></Link>
        </EditorialReveal>
      </section>
      <EditorialReveal direction="right">
        <InquiryForm />
      </EditorialReveal>
      <section className="contact-reassurance">
        <p className="editorial-section-kicker">Need help choosing a service?</p>
        <h2>Compare your<br /><em>travel options.</em></h2>
        <Link href="/services">Explore travel services <span aria-hidden="true">↗</span></Link>
        {siteConfig.contactEmail && <span className="contact-mail-note">Or write to <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></span>}
      </section>
    </main>
  );
}
