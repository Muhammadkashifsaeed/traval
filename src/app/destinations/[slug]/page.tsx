import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { JourneyCTA } from "@/components/layout/journey-cta";
import { destinations } from "@/features/destinations/destination-data";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { createPageMetadata } from "@/lib/seo";

type DestinationPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) return { title: "Destination not found", robots: { index: false, follow: false } };

  const description = `${destination.description} Explore practical planning notes and start a travel inquiry for ${destination.name}, ${destination.place}.`;
  return createPageMetadata({
    title: `${destination.name} travel guide`,
    description,
    path: `/destinations/${destination.slug}`,
    keywords: [`${destination.name} travel guide`, `${destination.name} travel`, `${destination.place} holidays`, `${destination.region} travel`, "trip planning"],
    image: destination.image,
  });
}

export default async function DestinationStoryPage({ params }: DestinationPageProps) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();

  const sameRegion = destinations.filter((item) => item.slug !== destination.slug && item.region === destination.region);
  const otherRegions = destinations.filter((item) => item.slug !== destination.slug && item.region !== destination.region);
  const relatedDestinations = [...sameRegion, ...otherRegions].slice(0, 2);

  return (
    <main className="destination-story">
      <section aria-labelledby="destination-story-title" className="destination-story-hero">
        <Image alt="" className="destination-story-image" fill fetchPriority="high" preload sizes="100vw" src={destination.image} />
        <div aria-hidden="true" className="destination-story-shade" />
        <EditorialReveal className="destination-story-hero-content" direction="left">
          <Link className="destination-breadcrumb" href="/destinations">Destinations <span aria-hidden="true">/</span> {destination.place}</Link>
          <p className="destination-story-eyebrow">{destination.region} / Destination guide</p>
          <h1 id="destination-story-title">{destination.name}</h1>
          <p className="destination-story-place">{destination.place}</p>
          <Link className="destination-story-scroll" href="#the-feeling">Explore the guide <span aria-hidden="true">&#8595;</span></Link>
        </EditorialReveal>
      </section>

      <section className="destination-story-intro" id="the-feeling">
        <EditorialReveal className="destination-story-intro-label" direction="left">A closer look</EditorialReveal>
        <EditorialReveal className="destination-story-intro-copy" direction="right">
          <h2>Every place has<br /><em>its own rhythm.</em></h2>
          <p>{destination.introduction}</p>
          <p>This is a starting guide, not a fixed itinerary. Share your dates, travel party and priorities to discuss suitable options.</p>
          <aside aria-label={`Planning note for ${destination.name}`} className="destination-planning-note">
            <span>Planning note</span>
            <p>{destination.planningNote}</p>
          </aside>
        </EditorialReveal>
      </section>

      <section aria-labelledby="destination-moments-title" className="destination-moments">
        <EditorialReveal className="destination-moments-heading" direction="left">
          <p className="destination-section-kicker">Details that shape the days</p>
          <h2 id="destination-moments-title">Plan around<br />the place.</h2>
        </EditorialReveal>
        <div className="destination-moment-list">
          {destination.moments.map((moment, index) => (
            <EditorialReveal delay={index * 0.05} direction={index % 2 === 0 ? "right" : "left"} key={moment.title}>
              <article className="destination-moment">
                <span className="destination-moment-number">0{index + 1}</span>
                <h3>{moment.title}</h3>
                <p>{moment.description}</p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </section>

      <section className="destination-story-cta">
        <EditorialReveal direction="up">
          <p className="destination-section-kicker">Interested in {destination.name}?</p>
          <h2>Start planning<br /><em>your visit.</em></h2>
          <p>Share your preferred dates and travel priorities. Routes, inclusions and availability can be discussed for your request.</p>
          <JourneyCTA href={`/booking?service=Trip%20planning&destination=${encodeURIComponent(destination.name)}`} label="Plan this trip" />
        </EditorialReveal>
      </section>

      <section aria-label="Continue exploring destinations" className="destination-related">
        <div className="destination-related-heading">
          <p className="destination-section-kicker">Continue exploring</p>
          <Link href="/destinations">View all destinations <ArrowUpRight aria-hidden="true" size={15} /></Link>
        </div>
        <div className="destination-related-grid">
          {relatedDestinations.map((related) => (
            <Link className="destination-related-card" href={`/destinations/${related.slug}`} key={related.slug}>
              <span className="destination-related-image">
                <Image alt={related.imageAlt} fill loading="lazy" sizes="(max-width: 700px) 100vw, 42vw" src={related.image} />
              </span>
              <span className="destination-related-place">{related.place}</span>
              <span className="destination-related-name">{related.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
