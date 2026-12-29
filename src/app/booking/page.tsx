import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BookingRequestForm } from "@/features/booking/booking-request-form";
import { bookingServiceOptions } from "@/features/booking/service-options";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Travel booking and service inquiries",
  description: "Request flight tickets, Umrah travel, a hotel stay, travel insurance or visa assistance. Share your dates and destination to begin a travel inquiry.",
  path: "/booking",
  keywords: ["travel booking", "flight ticket inquiry", "Umrah booking inquiry", "hotel booking inquiry", "travel insurance", "visit visa inquiry", "GCC freelance visa"],
});

const serviceLinks = bookingServiceOptions.map((service) => ({
  name: service,
  href: `/booking?service=${encodeURIComponent(service)}#inquiry`,
}));

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string; destination?: string }> }) {
  const params = await searchParams;
  const defaultService = params.service && bookingServiceOptions.includes(params.service as (typeof bookingServiceOptions)[number]) ? params.service : "Trip planning";
  const defaultDestination = typeof params.destination === "string" ? params.destination : "";

  return (
    <main className="booking-page">
      <section aria-labelledby="booking-title" className="booking-hero" style={{ "--hero-backdrop": 'url("/media/services/air-travel.webp")' } as CSSProperties}>
        <Image alt="" className="booking-hero-image" fill priority sizes="100vw" src="/media/services/air-travel.webp" />
        <div aria-hidden="true" className="booking-hero-shade" />
        <EditorialReveal className="booking-hero-content" direction="left">
          <p className="editorial-eyebrow">A request, made personal</p>
          <h1 id="booking-title">Let&apos;s plan<br /><em>your way there.</em></h1>
          <p>Choose a service and share the details you know. The form prepares an email draft for you to review and send; no booking is made until details and availability are confirmed with you.</p>
          <Link className="editorial-scroll-link" href="#inquiry"><span>Start your request</span><ArrowDown aria-hidden="true" size={15} strokeWidth={1.5} /></Link>
        </EditorialReveal>
      </section>

      <section aria-label="Choose a travel service" className="booking-service-shortcuts">
        <p className="editorial-section-kicker">What would you like help with?</p>
        <div>{serviceLinks.map((service) => <Link aria-current={defaultService === service.name ? "page" : undefined} href={service.href} key={service.name}>{service.name}<ArrowUpRight aria-hidden="true" size={15} /></Link>)}</div>
      </section>

      <EditorialReveal direction="right">
        <BookingRequestForm defaultDestination={defaultDestination} defaultService={defaultService} key={`${defaultService}-${defaultDestination}`} />
      </EditorialReveal>
      <p className="booking-disclaimer">Sending a request does not confirm a flight, hotel, insurance policy, tour or visa. Availability, prices, policy details and visa requirements are reviewed with you before any service is confirmed.</p>
    </main>
  );
}
