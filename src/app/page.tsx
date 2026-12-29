import Link from "next/link";
import { JourneyCTA } from "@/components/layout/journey-cta";
import { FeaturedDestinations } from "@/features/home/featured-destinations";
import { JourneyApproach } from "@/features/home/journey-approach";
import { CinematicHero } from "@/features/home/cinematic-hero";
import { TravelServices } from "@/features/home/travel-services";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Travel Booking, Hajj, Umrah & Visa Assistance",
  description: "Plan Hajj and Umrah, Asia tours, flight tickets, hotel stays, travel insurance and worldwide visa inquiries with Time Py Travel.",
  path: "/",
  keywords: ["travel agency", "Hajj and Umrah travel", "flight tickets", "hotel booking", "Asia tours", "visit visa assistance", "travel insurance", "GCC freelance visa"],
});

export default function HomePage() {
  return (
    <main className="home-page">
      <CinematicHero />
      <TravelServices />

      <section aria-labelledby="home-editorial-title" className="home-editorial">
        <p className="home-editorial-label">One place to begin your travel plans</p>
        <EditorialReveal className="home-editorial-main" direction="left">
          <h2 id="home-editorial-title">Go beyond<br />the <em>expected.</em></h2>
          <div className="home-editorial-aside">
            <p>From Umrah and air tickets to hotel stays, travel insurance and visa inquiries, find the support that fits your journey.</p>
            <Link className="home-editorial-link" href="/our-story">Discover our way of travel <span aria-hidden="true">↗</span></Link>
          </div>
        </EditorialReveal>
        <span aria-hidden="true" className="home-editorial-mark">A little more wonder, a little less itinerary.</span>
      </section>

      <FeaturedDestinations />
      <JourneyApproach />

      <section aria-labelledby="home-invitation-title" className="home-invitation">
        <EditorialReveal direction="right">
          <p className="home-section-kicker">Start planning with the details you know</p>
          <h2 id="home-invitation-title">Your next step<br /><em>starts here.</em></h2>
          <p>Choose pilgrimage travel, air tickets, a hotel stay, travel insurance or a visa inquiry. Share your dates and destination to begin.</p>
          <JourneyCTA href="/booking" label="Plan / book your trip" />
        </EditorialReveal>
      </section>

    </main>
  );
}
