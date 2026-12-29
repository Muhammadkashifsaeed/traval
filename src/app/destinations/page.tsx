import { DestinationGrid } from "@/features/destinations/destination-grid";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Travel destinations and guides",
  description: "Explore travel guides for Italy, Greece, Japan, the Maldives and Tanzania. Compare destination ideas and start planning a trip around your dates.",
  path: "/destinations",
  keywords: ["travel destinations", "Italy travel guide", "Greece islands", "Japan travel", "Maldives holidays", "Tanzania safari", "destination guides"],
});

export default function DestinationsPage() {
  return (
    <main className="destinations-page">
      <section aria-labelledby="destinations-title" className="destinations-intro">
        <EditorialReveal className="destinations-intro-inner" direction="left">
          <p className="destinations-eyebrow">Six places, each with its own rhythm</p>
          <h1 id="destinations-title">Find your next<br /><em>way away.</em></h1>
          <p className="destinations-intro-copy">From Amalfi&apos;s coastal towns and the Dolomites to Kyoto, Baa Atoll and the Serengeti, explore the character of each place and the details that shape a trip there.</p>
          <span aria-hidden="true" className="destinations-intro-index">A collection of considered places <span>— 01 / 06</span></span>
        </EditorialReveal>
      </section>
      <div className="destinations-content"><DestinationGrid /></div>
    </main>
  );
}
