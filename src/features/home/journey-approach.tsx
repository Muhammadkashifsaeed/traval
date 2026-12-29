import Link from "next/link";
import { EditorialReveal } from "@/components/ui/editorial-reveal";

const steps = [
  { number: "01", title: "Tell us what you need", description: "Share your destination, dates and travel party, whether you are planning Umrah, a tour, visa support or flights." },
  { number: "02", title: "Review the next steps", description: "We use your details to clarify the request, explain what information is needed and discuss available options." },
  { number: "03", title: "Move ahead with clarity", description: "Review the details together before confirming arrangements. Requirements, availability and final terms depend on your request." },
];

export function JourneyApproach() {
  return (
    <section aria-labelledby="home-approach-title" className="home-approach">
      <EditorialReveal className="home-approach-heading" direction="left">
        <p className="home-section-kicker">A considered way of getting there</p>
        <h2 id="home-approach-title">Clear steps.<br /><em>Thoughtful support.</em></h2>
        <p>Good travel support starts with the right details. We help organize your inquiry, explain the next steps and keep the plan clear from the start.</p>
      </EditorialReveal>
      <div className="home-approach-steps">
        {steps.map((step, index) => (
          <EditorialReveal className="home-approach-reveal" delay={index * 0.06} direction={index % 2 === 0 ? "left" : "right"} key={step.number}>
            <article className="home-approach-step">
              <span className="home-approach-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          </EditorialReveal>
        ))}
      </div>
      <EditorialReveal direction="right">
        <Link className="home-approach-link" href="/our-story">A little more about our approach <span aria-hidden="true">↗</span></Link>
      </EditorialReveal>
    </section>
  );
}
