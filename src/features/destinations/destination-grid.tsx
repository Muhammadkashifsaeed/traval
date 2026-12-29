"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { destinationRegions, destinations, type DestinationRegion } from "@/features/destinations/destination-data";

type RegionFilter = (typeof destinationRegions)[number];

export function DestinationGrid() {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>("All places");
  const reduceMotion = useReducedMotion();
  const visibleDestinations = activeRegion === "All places"
    ? destinations
    : destinations.filter((destination) => destination.region === activeRegion as DestinationRegion);

  return (
    <section aria-labelledby="destination-list-title" className="destination-discovery">
      <div className="destination-discovery-head">
        <div>
          <p className="destination-section-kicker">Start with the landscape</p>
          <h2 id="destination-list-title">Where are you drawn to?</h2>
        </div>
        <p className="destination-discovery-note">Filter by region, open a destination guide and see what matters when planning your stay.</p>
      </div>

      <div aria-label="Filter destinations by region" className="destination-filters" role="group">
        {destinationRegions.map((region) => (
          <button
            aria-pressed={activeRegion === region}
            className={`destination-filter ${activeRegion === region ? "is-active" : ""}`}
            key={region}
            onClick={() => setActiveRegion(region)}
            type="button"
          >
            {region}
          </button>
        ))}
        <span aria-live="polite" className="destination-count">{String(visibleDestinations.length).padStart(2, "0")} places</span>
      </div>

      <motion.div layout className="destination-grid">
        <AnimatePresence initial={false} mode="popLayout">
          {visibleDestinations.map((destination, index) => (
            <motion.article
              animate={{ opacity: 1, x: 0, y: 0 }}
              className={`destination-card ${destination.featured ? "destination-card-featured" : ""}`}
              exit={{ opacity: 0, x: reduceMotion ? 0 : index % 2 === 0 ? -12 : 12 }}
              initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -16 : 16 }}
              key={destination.slug}
              layout
              transition={{ duration: reduceMotion ? 0.01 : 0.34, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.12) }}
            >
              <div className="destination-card-image">
                <Image
                  alt={destination.imageAlt}
                  className="destination-photo"
                  fill
                  loading="lazy"
                  sizes={destination.featured ? "(max-width: 760px) 100vw, 58vw" : "(max-width: 760px) 100vw, 42vw"}
                  src={destination.image}
                />
                <span className="destination-card-index">{String(destinations.indexOf(destination) + 1).padStart(2, "0")}</span>
                <span className="destination-card-region">{destination.region}</span>
              </div>
              <div className="destination-card-copy">
                <div className="destination-card-heading">
                  <div>
                    <p className="destination-card-place">{destination.place}</p>
                    <h3>{destination.name}</h3>
                  </div>
                  <Link aria-label={`Explore ${destination.name}`} className="destination-card-link" href={`/destinations/${destination.slug}`}>
                    <span>Explore this place</span><span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <p className="destination-card-description">{destination.description}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="destination-footnote">A starting collection, not a limit. Share another destination, your dates and travel style to begin an inquiry.</p>
    </section>
  );
}
