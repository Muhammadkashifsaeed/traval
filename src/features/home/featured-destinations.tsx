import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/features/destinations/destination-data";
import { EditorialReveal } from "@/components/ui/editorial-reveal";

const featuredSlugs = ["amalfi-coast", "kyoto", "baa-atoll"];
const featuredDestinations = featuredSlugs.flatMap((slug) => {
  const destination = destinations.find((item) => item.slug === slug);
  return destination ? [destination] : [];
});

export function FeaturedDestinations() {
  return (
    <section aria-labelledby="home-destinations-title" className="home-destinations">
      <EditorialReveal className="home-section-heading" direction="right">
        <div>
          <p className="home-section-kicker">Selected places across Europe, Asia and the Indian Ocean</p>
          <h2 id="home-destinations-title">Places worth exploring.</h2>
        </div>
        <Link className="home-section-link" href="/destinations">Explore all destinations <span aria-hidden="true">↗</span></Link>
      </EditorialReveal>
      <div className="home-destination-grid">
        {featuredDestinations.map((destination, index) => (
          <EditorialReveal className={`home-destination-reveal home-destination-reveal-${index + 1}`} delay={index * 0.06} direction={index % 2 === 0 ? "left" : "right"} key={destination.slug}>
            <Link className="home-destination-card" href={`/destinations/${destination.slug}`}>
              <div className="home-destination-image">
                <Image alt={destination.imageAlt} fill loading="lazy" sizes="(max-width: 700px) 100vw, 33vw" src={destination.image} />
                <span className="home-destination-image-shade" />
                <span className="home-destination-index">{String(index + 1).padStart(2, "0")} / 03</span>
                <span aria-hidden="true" className="home-destination-open">↗</span>
                <div className="home-destination-caption">
                  <span>{destination.place}</span>
                  <h3>{destination.name}</h3>
                </div>
              </div>
            </Link>
          </EditorialReveal>
        ))}
      </div>
    </section>
  );
}
