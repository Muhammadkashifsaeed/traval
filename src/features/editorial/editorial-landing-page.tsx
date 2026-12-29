import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { JourneyCTA } from "@/components/layout/journey-cta";
import type { EditorialPageContent } from "@/features/editorial/page-content";

export function EditorialLandingPage({ content, pageSlug }: { content: EditorialPageContent; pageSlug: string }) {
  const invitation = content.invitation ?? {
    kicker: "The first step is a conversation",
    title: "A journey that feels like yours.",
    copy: "Tell us what you are drawn to. We will begin with the feeling, then shape the details together.",
    action: "Plan / book your trip",
  };

  return (
    <main className={`editorial-page editorial-page-${pageSlug}`}>
      <section aria-labelledby="editorial-page-title" className="editorial-hero" style={{ "--hero-backdrop": `url("${content.image}")` } as CSSProperties}>
        <Image alt="" className="editorial-hero-image" fill priority sizes="100vw" src={content.image} />
        <div aria-hidden="true" className="editorial-hero-shade" />
        <EditorialReveal className="editorial-hero-content" direction="left">
          <p className="editorial-eyebrow">{content.eyebrow}</p>
          <h1 id="editorial-page-title">{content.title}<br /><em>{content.titleAccent}</em></h1>
          <p className="editorial-hero-description">{content.description}</p>
          <Link className="editorial-scroll-link" href="#editorial-beginnings">Explore the page <ArrowDown aria-hidden="true" size={15} strokeWidth={1.5} /></Link>
        </EditorialReveal>
        <span aria-hidden="true" className="editorial-hero-index">TIME PY TRAVEL <span>·</span> PRIVATE TRAVEL, CONSIDERED</span>
      </section>

      <section className="editorial-introduction" id="editorial-beginnings">
        <EditorialReveal className="editorial-introduction-inner" direction="right">
          <p className="editorial-section-kicker">{content.sectionKicker}</p>
          <h2>{content.sectionTitle}</h2>
          <p>{content.sectionCopy}</p>
        </EditorialReveal>
      </section>

      <section aria-label={content.sectionKicker} className="editorial-card-section">
        <div className={`editorial-card-grid ${content.cards.length === 4 ? "editorial-card-grid-four" : ""} ${content.cards.length === 5 ? "editorial-card-grid-five" : ""} ${content.cards.length === 7 ? "editorial-card-grid-seven" : ""}`}>
          {content.cards.map((card, index) => (
            <EditorialReveal className={`editorial-card editorial-card-${index + 1}`} delay={index * 0.05} direction={index % 2 === 0 ? "left" : "right"} key={card.index}>
              <Link aria-label={`${card.title}: explore ${card.eyebrow}`} className="editorial-card-link" href={card.href}>
                <span className="editorial-card-image" style={{ "--card-backdrop": `url("${card.image}")` } as CSSProperties}>
                  <Image alt={card.imageAlt} fill loading="lazy" sizes="(max-width: 760px) 100vw, 33vw" src={card.image} />
                  <span aria-hidden="true" className="editorial-card-image-shade" />
                  <span className="editorial-card-index">{card.index}</span>
                  <span aria-hidden="true" className="editorial-card-arrow"><ArrowUpRight size={19} strokeWidth={1.4} /></span>
                </span>
                <span className="editorial-card-copy">
                  <span className="editorial-card-eyebrow">{card.eyebrow}</span>
                  <span className="editorial-card-title">{card.title}</span>
                  <span className="editorial-card-description">{card.description}</span>
                  <span className="editorial-card-action">{content.cardAction ?? "Explore this place"} <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} /></span>
                </span>
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </section>

      <section className="editorial-page-invitation">
        <EditorialReveal direction="up">
          <p className="editorial-section-kicker">{invitation.kicker}</p>
          <h2>{invitation.title}</h2>
          <p>{invitation.copy}</p>
          <JourneyCTA href={invitation.href ?? "/booking"} label={invitation.action} />
        </EditorialReveal>
      </section>
    </main>
  );
}
