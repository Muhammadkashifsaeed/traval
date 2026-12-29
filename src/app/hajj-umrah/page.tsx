import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Hajj and Umrah travel inquiries",
  description: "Begin a Hajj or Umrah travel inquiry with your preferred dates, departure city and group size. Discuss Makkah and Madinah travel needs and next steps.",
  path: "/hajj-umrah",
  keywords: ["Hajj travel inquiry", "Umrah travel inquiry", "Makkah travel", "Madinah travel", "Umrah planning", "pilgrimage travel"],
  image: "/media/services/umrah-makkah.webp",
});

const pilgrimageOptions = [
  { number: "01", title: "Umrah inquiry", copy: "Include your departure city, preferred travel window, group size and any accommodation or mobility considerations you would like to discuss.", href: "/booking?service=Umrah%20inquiry&destination=Makkah%20and%20Madinah" },
  { number: "02", title: "Hajj inquiry", copy: "Tell us about your Hajj travel interest and timing. Availability and registration requirements depend on the relevant official process and will need to be confirmed.", href: "/booking?service=Hajj%20inquiry&destination=Makkah%20and%20Madinah" },
  { number: "03", title: "Family and group travel", copy: "Tell us how many people may travel, ages of children if relevant, rooming preferences and any mobility needs.", href: "/booking?service=Umrah%20inquiry&destination=Makkah%20and%20Madinah" },
];

export default function HajjUmrahPage() {
  return (
    <main className="pilgrimage-page">
      <section aria-labelledby="pilgrimage-title" className="pilgrimage-hero" style={{ "--hero-backdrop": 'url("/media/services/umrah-makkah.webp")' } as CSSProperties}>
        <Image alt="The Kaaba in Masjid al-Haram at first light, with pilgrims seen respectfully at a distance" className="pilgrimage-hero-image" fill priority sizes="100vw" src="/media/services/umrah-makkah.webp" />
        <div aria-hidden="true" className="pilgrimage-hero-shade" />
        <EditorialReveal className="pilgrimage-hero-content" direction="left">
          <p className="editorial-eyebrow">Hajj & Umrah travel inquiries</p>
          <h1 id="pilgrimage-title">A journey<br /><em>close to the heart.</em></h1>
          <p>Begin with the dates and travel needs you know. We will listen, discuss your request and help clarify the next steps.</p>
          <Link className="editorial-scroll-link" href="#pilgrimage-options"><span>Explore your options</span><ArrowDown aria-hidden="true" size={15} strokeWidth={1.5} /></Link>
        </EditorialReveal>
      </section>

      <section className="pilgrimage-intro">
        <EditorialReveal direction="right">
          <p className="editorial-section-kicker">Thoughtful planning, one detail at a time</p>
          <h2>Make space for<br /><em>what matters most.</em></h2>
          <p>Every pilgrimage request is personal. Share your preferred timing, party size and questions so the conversation can begin with your needs.</p>
        </EditorialReveal>
      </section>

      <section aria-label="Pilgrimage travel inquiry options" className="pilgrimage-options" id="pilgrimage-options">
        {pilgrimageOptions.map((option, index) => (
          <EditorialReveal className="pilgrimage-option" delay={index * 0.05} direction={index % 2 === 0 ? "left" : "right"} key={option.number}>
            <span className="pilgrimage-option-number">{option.number}</span>
            <h2>{option.title}</h2>
            <p>{option.copy}</p>
            <Link href={option.href}>Start this inquiry <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </EditorialReveal>
        ))}
      </section>

      <section aria-labelledby="pilgrimage-places-title" className="pilgrimage-places">
        <EditorialReveal className="pilgrimage-places-heading" direction="left">
          <p className="editorial-section-kicker">A journey through two holy cities</p>
          <h2 id="pilgrimage-places-title">Makkah and Madinah,<br /><em>planned with care.</em></h2>
          <p>Share your travel window, departure city and group needs. Travel between cities, accommodation and availability can then be discussed for your request.</p>
        </EditorialReveal>
        <div className="pilgrimage-places-grid">
          <EditorialReveal delay={0.04} direction="left">
            <figure className="pilgrimage-place-card">
              <div className="pilgrimage-place-image" style={{ "--card-backdrop": 'url("/media/services/pilgrimage-makkah.webp")' } as CSSProperties}>
                <Image alt="The Kaaba in the courtyard of Masjid al-Haram in Makkah, seen from a respectful distance" fill loading="lazy" sizes="(max-width: 700px) 100vw, 50vw" src="/media/services/pilgrimage-makkah.webp" />
                <span aria-hidden="true" className="pilgrimage-place-shade" />
                <span className="pilgrimage-place-number">01 / MAKKAH</span>
              </div>
              <figcaption><strong>Makkah</strong><span>Masjid al-Haram</span></figcaption>
            </figure>
          </EditorialReveal>
          <EditorialReveal delay={0.1} direction="right">
            <figure className="pilgrimage-place-card">
              <div className="pilgrimage-place-image" style={{ "--card-backdrop": 'url("/media/services/pilgrimage-madinah.webp")' } as CSSProperties}>
                <Image alt="The courtyard umbrellas and green dome of Al-Masjid an-Nabawi in Madinah in soft morning light" fill loading="lazy" sizes="(max-width: 700px) 100vw, 50vw" src="/media/services/pilgrimage-madinah.webp" />
                <span aria-hidden="true" className="pilgrimage-place-shade" />
                <span className="pilgrimage-place-number">02 / MADINAH</span>
              </div>
              <figcaption><strong>Madinah</strong><span>Al-Masjid an-Nabawi</span></figcaption>
            </figure>
          </EditorialReveal>
        </div>
      </section>

      <section className="pilgrimage-notes">
        <p className="editorial-section-kicker">Before you send a request</p>
        <div className="pilgrimage-note-grid">
          <p>Share the month or dates you are considering, how many people may travel and whether your plans are flexible.</p>
          <p>Package details, transport, accommodation and availability are discussed and confirmed with you before any booking is made.</p>
          <p>Official Hajj registration, entry permissions and current requirements are subject to the relevant authorities and your circumstances.</p>
        </div>
        <Link className="pilgrimage-primary-link" href="/booking?service=Umrah%20inquiry&destination=Makkah%20and%20Madinah">Send a pilgrimage inquiry <ArrowUpRight aria-hidden="true" size={16} /></Link>
      </section>
    </main>
  );
}
