import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { EditorialLandingPage } from "@/features/editorial/editorial-landing-page";
import { editorialPages } from "@/features/editorial/page-content";
import { createPageMetadata } from "@/lib/seo";

const routeSlugs = [...Object.keys(editorialPages), "our-story"];

export const dynamicParams = false;

export function generateStaticParams() {
  return routeSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "our-story") {
    return createPageMetadata({
      title: "Our travel planning approach",
      description: "Discover Time Py Travel’s approach to Hajj and Umrah, Asia tours, visa assistance and flights, with clear planning support from your first inquiry.",
      path: "/our-story",
      keywords: ["about Time Py Travel", "travel planning approach", "travel inquiry process", "pilgrimage travel", "visa assistance"],
    });
  }
  const content = editorialPages[slug];
  if (!content) return { title: "Travel page not found", robots: { index: false, follow: false } };

  const metadataBySlug: Record<string, { title: string; keywords: string[] }> = {
    services: { title: "Travel services", keywords: ["travel services", "Umrah travel", "Asia tours", "flight tickets", "hotel booking", "travel insurance", "visit visa", "GCC freelance visa"] },
    "asia-tours": { title: "Asia tours and trip planning", keywords: ["Asia tours", "Japan tours", "Thailand tours", "Vietnam tours", "Indonesia tours", "Asia trip planning"] },
    "hotel-booking": { title: "Hotel booking and stay planning", keywords: ["hotel booking", "hotel reservations", "accommodation booking", "hotel options", "travel stay planning"] },
    "travel-insurance": { title: "Travel insurance inquiries", keywords: ["travel insurance", "travel cover inquiry", "travel policy options", "trip protection", "travel insurance assistance"] },
    "gcc-freelance-visas": { title: "GCC freelance visa inquiries", keywords: ["GCC freelance visa", "UAE freelance visa inquiry", "Saudi freelance visa", "Qatar freelance visa", "Bahrain freelance visa", "Oman freelance visa"] },
    "visa-services": { title: "Worldwide visa assistance", keywords: ["visit visa assistance", "Dubai visit visa", "Saudi visa inquiry", "Qatar visa inquiry", "Oman visa inquiry", "Bahrain visa inquiry", "Malaysia visa inquiry", "GCC freelance visa"] },
    flights: { title: "Flight ticket requests", keywords: ["flight ticket inquiry", "air ticket booking", "international flights", "one-way flights", "return flights", "multi-city flights"] },
    experiences: { title: "Travel experiences and inspiration", keywords: ["travel experiences", "coastal holidays", "mountain trips", "safari travel", "holiday inspiration"] },
    journeys: { title: "Custom travel planning", keywords: ["custom travel planning", "personalized itinerary", "Italy trip planning", "Japan trip planning", "Maldives holidays"] },
    journal: { title: "Travel journal and destination ideas", keywords: ["travel journal", "destination ideas", "Kyoto travel guide", "Cyclades travel", "Amalfi Coast guide"] },
  };
  const pageSeo = metadataBySlug[slug];
  if (!pageSeo) return { title: "Travel page not found", robots: { index: false, follow: false } };
  return createPageMetadata({ title: pageSeo.title, description: content.description, path: `/${slug}`, keywords: pageSeo.keywords, image: content.image });
}

export default async function EditorialRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "our-story") {
    const content = editorialPages[slug];
    if (!content) notFound();
    return <EditorialLandingPage content={content} pageSlug={slug} />;
  }

  return (
    <main className="story-page">
      <section aria-labelledby="story-page-title" className="story-hero">
        <Image alt="" className="story-hero-image" fill priority sizes="100vw" src="/media/destinations/italy/amalfi-coast.webp" />
        <div aria-hidden="true" className="story-hero-shade" />
        <EditorialReveal className="story-hero-content" direction="left">
          <p className="editorial-eyebrow">How we approach your request</p>
          <h1 id="story-page-title">Good planning<br /><em>starts with listening.</em></h1>
          <p>We bring Hajj and Umrah inquiries, Asia tour planning, visa assistance and flight requests into one clear place to begin.</p>
          <Link className="editorial-scroll-link" href="#our-belief">What we believe <span aria-hidden="true">↓</span></Link>
        </EditorialReveal>
      </section>

      <section className="story-belief" id="our-belief">
        <EditorialReveal className="story-belief-inner" direction="right">
          <p className="editorial-section-kicker">Clear details make better conversations</p>
          <h2>Understand the request.<br /><em>Then plan the next step.</em></h2>
          <p>Every inquiry starts with what you know: destination, dates, travelers and purpose. We use those details to discuss relevant options, information needed and current availability before anything is confirmed.</p>
        </EditorialReveal>
      </section>

      <section aria-label="Our approach to travel" className="story-principles">
        {[
          { n: "01", title: "Understand your plans", copy: "We start with the destination, purpose, preferred dates, group size and questions you want answered." },
          { n: "02", title: "Discuss suitable options", copy: "Routes, services, document guidance and availability depend on the request and current requirements." },
          { n: "03", title: "Confirm the details", copy: "Review the itinerary, price, inclusions and terms with us before any booking is confirmed." },
        ].map((principle, index) => (
          <EditorialReveal className="story-principle" delay={index * 0.05} direction={index % 2 === 0 ? "left" : "right"} key={principle.n}>
            <span>{principle.n}</span><h3>{principle.title}</h3><p>{principle.copy}</p>
          </EditorialReveal>
        ))}
      </section>

      <section className="story-places">
        <EditorialReveal className="story-places-copy" direction="left">
          <p className="editorial-section-kicker">Explore the destination collection</p>
          <h2>Choose a place<br /><em>to begin.</em></h2>
          <p>Browse destination guides for Italy, Greece, Japan, the Maldives and Tanzania, then share the timing and travel style you have in mind.</p>
          <Link className="story-places-link" href="/destinations">Explore destinations <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </EditorialReveal>
        <EditorialReveal className="story-places-image" direction="right"><Image alt="Sunlit Mediterranean coastline and terraced hillside village" fill loading="lazy" sizes="(max-width: 760px) 100vw, 50vw" src="/media/destinations/italy/amalfi-coast.webp" /></EditorialReveal>
      </section>
    </main>
  );
}
