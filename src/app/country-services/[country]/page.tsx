import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { countryTravelServices, countryVisaOptions } from "@/features/visa/country-service-data";
import { createPageMetadata } from "@/lib/seo";

type CountryPageProps = { params: Promise<{ country: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return countryTravelServices.map(({ slug }) => ({ country: slug }));
}

export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const { country } = await params;
  const item = countryTravelServices.find((entry) => entry.slug === country);
  if (!item) return { title: "Country travel services not found", robots: { index: false, follow: false } };
  if (item.slug === "uae") {
    return createPageMetadata({
      title: "Dubai tourist visa, visit and flight inquiries",
      description: "Start a Dubai tourist or visit visa inquiry, ask about UAE work-related travel, or request flights. Requirements and eligibility depend on your circumstances and current official guidance.",
      path: "/country-services/uae",
      keywords: ["Dubai tourist visa inquiry", "UAE visit visa", "Dubai flights", "UAE work visa inquiry", "Dubai travel services"],
      image: item.image,
    });
  }
  const countryKeywords: Record<string, string[]> = {
    "saudi-arabia": ["Saudi Arabia visit visa inquiry", "Saudi travel services", "Saudi flights", "Hajj travel", "Umrah travel"],
    qatar: ["Qatar visit visa inquiry", "Qatar travel services", "flights to Qatar", "Doha travel"],
    china: ["China visit visa inquiry", "China travel planning", "flights to China", "China travel services"],
    japan: ["Japan visit visa inquiry", "Japan travel planning", "flights to Japan", "Japan travel services"],
  };
  return createPageMetadata({
    title: `${item.name} travel and visa inquiries`,
    description: `Start a visit visa, work-related travel or flight inquiry for ${item.name}. Requirements and eligibility depend on your circumstances and current official guidance.`,
    path: `/country-services/${item.slug}`,
    keywords: countryKeywords[item.slug] ?? [`${item.name} travel`, `${item.name} visa inquiry`, `${item.name} flights`],
    image: item.image,
  });
}

export default async function CountryServicePage({ params }: CountryPageProps) {
  const { country } = await params;
  const item = countryTravelServices.find((entry) => entry.slug === country);
  if (!item) notFound();

  const services = [
    ...countryVisaOptions.map((option) => {
      const isUae = item.slug === "uae";
      const title = isUae
        ? option.service === "Visit visa inquiry"
          ? "Dubai tourist or visit visa"
          : option.service === "Work visa inquiry"
            ? "UAE work visa inquiry"
            : "Flights to Dubai and the UAE"
        : option.title;
      const description = isUae
        ? option.service === "Visit visa inquiry"
          ? "Planning a Dubai holiday or family visit? Share your passport nationality, travel purpose, intended dates and stay length. We can organize your inquiry; visa category, documents, fees and eligibility must be checked against current official guidance for your case."
          : option.service === "Work visa inquiry"
            ? "For a UAE work-related inquiry, include your role, employer or sponsor details if available, and your expected travel timing. Work authorization and visa decisions follow the relevant official process."
            : "Request flight options to Dubai or another UAE destination. Share your departure city, dates, traveler count and cabin preference; fares and seats depend on availability when checked."
        : option.description;

      return {
        ...option,
        title,
        description,
        href: `/booking?service=${encodeURIComponent(option.service)}&destination=${encodeURIComponent(item.name)}`,
      };
    }),
    ...(item.slug === "saudi-arabia"
      ? [{
          service: "Hajj inquiry",
          title: "Hajj & Umrah travel",
          description: "For pilgrimage planning, share your preferred dates and party size on our dedicated Hajj and Umrah page.",
          href: "/hajj-umrah",
        }]
      : []),
  ];

  return (
    <main className="country-service-page">
      <section aria-labelledby="country-service-title" className="country-service-hero" style={{ "--hero-backdrop": `url("${item.image}")` } as CSSProperties}>
        <Image alt="" className="country-service-image" fill priority sizes="100vw" src={item.image} />
        <div aria-hidden="true" className="country-service-shade" />
        <EditorialReveal className="country-service-hero-content" direction="left">
          <Link className="country-service-breadcrumb" href="/visa-services">Visa and country services <span aria-hidden="true">/</span> {item.region}</Link>
          <p className="editorial-eyebrow">Country travel services · {item.region}</p>
          <h1 id="country-service-title">{item.name}</h1>
          <p>{item.introduction}</p>
          <Link className="editorial-scroll-link" href="#country-options"><span>Choose a service</span><ArrowDown aria-hidden="true" size={15} strokeWidth={1.5} /></Link>
        </EditorialReveal>
      </section>

      <section className="country-service-intro">
        <EditorialReveal direction="right">
          <p className="editorial-section-kicker">Start with your travel purpose</p>
          <h2>Choose the request.<br /><em>Share the right details.</em></h2>
          <p>{item.slug === "uae"
            ? "For Dubai tourist and family visit inquiries, share your passport nationality, travel dates and intended stay. For a work-related inquiry, add employer or sponsor details if you have them. We can also help start a flight request to Dubai or elsewhere in the UAE."
            : "Select a visit visa inquiry, work visa inquiry or air ticket request. Passport nationality, travel purpose, employer or sponsor details and dates help us understand what to discuss next."}</p>
        </EditorialReveal>
      </section>

      <section aria-label={`Travel services for ${item.name}`} className={`country-service-options country-service-options-${services.length}`} id="country-options">
        {services.map((service, index) => (
          <EditorialReveal className="country-service-option" delay={index * 0.05} direction={index % 2 === 0 ? "left" : "right"} key={service.title}>
            <span className="country-service-option-number">0{index + 1}</span>
            <p className="editorial-section-kicker">{service.service}</p>
            <h2>{service.title}</h2>
            <p className="country-service-option-copy">{service.description}</p>
            <Link href={service.href}>{service.service === "Hajj inquiry" ? "Explore pilgrimage travel" : "Start this inquiry"}<ArrowUpRight aria-hidden="true" size={16} /></Link>
          </EditorialReveal>
        ))}
      </section>

      <section className="country-service-guidance">
        <EditorialReveal direction="left">
          <p className="editorial-section-kicker">A considered first step</p>
          <h2>Start with clear details.<br /><em>Review the next steps.</em></h2>
        </EditorialReveal>
        <EditorialReveal className="country-service-guidance-copy" direction="right">
          <p>Visa categories, required documents, sponsor details and processing vary by passport, purpose and the current rules for each destination. We can help organize your inquiry and point you to current official guidance.</p>
          <p>Any approval is decided by the relevant authority. Flight routes and prices are checked for your dates when your request is reviewed.</p>
          <Link href={`/booking?service=Trip%20planning&destination=${encodeURIComponent(item.name)}`}>Send a travel inquiry for {item.name}<ArrowUpRight aria-hidden="true" size={16} /></Link>
        </EditorialReveal>
      </section>
    </main>
  );
}
