"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingServiceOptions } from "@/features/booking/service-options";

const serviceOptions: readonly string[] = bookingServiceOptions;

const fieldCopy: Record<string, string> = {
  "Trip planning": "Tell us the places and dates you are considering. Flexible plans are welcome.",
  "Hajj inquiry": "Share your preferred timing and group details so we can start with your pilgrimage request.",
  "Umrah inquiry": "Let us know your preferred travel window and who may be traveling with you.",
  "Asia tour": "Choose a country or outline the places and experiences you want to include.",
  "Visit visa inquiry": "Tell us the country, travel purpose and passport nationality you will apply with.",
  "Work visa inquiry": "Share the country and any employer or sponsor details you already have. No passport number is needed here.",
  "GCC freelance visa inquiry": "Tell us which GCC destination you have in mind and share your work profile and preferred timing. Eligibility and authorization depend on the relevant official process.",
  "Visa assistance": "Share your destination and purpose so we can understand the kind of visa guidance you need.",
  "Flight booking": "Add the route, travel pattern and cabin preference to start a flight request.",
  "Travel insurance": "Share your destination, travel dates and traveler details so available travel insurance options can be discussed.",
  "Hotel booking": "Tell us your destination, check-in and check-out dates, guest count and room preferences.",
  "Other travel support": "Tell us what you need help with and we will start there.",
};

type BookingRequestFormProps = { defaultService?: string; defaultDestination?: string };

export function BookingRequestForm({ defaultService = "Trip planning", defaultDestination = "" }: BookingRequestFormProps) {
  const safeDefault = serviceOptions.includes(defaultService) ? defaultService : "Trip planning";
  const [service, setService] = useState(safeDefault);
  const [notice, setNotice] = useState("");
  const reduceMotion = useReducedMotion();
  const isFlight = service === "Flight booking";
  const isVisa = service.includes("visa") || service === "Visa assistance";
  const isWorkVisa = service === "Work visa inquiry" || service === "GCC freelance visa inquiry";
  const isPilgrimage = service === "Hajj inquiry" || service === "Umrah inquiry";
  const isAsiaTour = service === "Asia tour";
  const isInsurance = service === "Travel insurance";
  const isHotel = service === "Hotel booking";

  async function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string, fallback = "Not provided") => String(form.get(key) ?? fallback).trim() || fallback;
    const name = value("name", "");
    const email = value("email", "");
    const destination = value("destination", "Not decided yet");
    const serviceName = value("service");
    const details = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${value("phone")}`,
      `Requested service: ${serviceName}`,
      `Starting from: ${value("origin")}`,
      `Destination / route: ${destination}`,
      `Travel dates: ${value("timing")}`,
      `Travelers: ${value("travelers")}`,
      isFlight ? `Journey type: ${value("journeyType")}` : "",
      isFlight ? `Cabin preference: ${value("cabin")}` : "",
      isVisa ? `Passport nationality: ${value("nationality")}` : "",
      isWorkVisa ? `Employer / sponsor details: ${value("employer")}` : "",
      isInsurance ? `Insurance interest: ${value("insuranceInterest")}` : "",
      isHotel ? `Room preference: ${value("roomPreference")}` : "",
      isPilgrimage ? `Pilgrimage: ${value("pilgrimageType")}` : "",
      isAsiaTour ? `Travel interests: ${value("interests")}` : "",
      "",
      "Additional notes:",
      value("note", "No additional notes"),
    ].filter(Boolean).join("\n");
    const subject = `${serviceName} request · ${destination}`;
    if (!siteConfig.contactEmail) {
      try {
        await navigator.clipboard.writeText(`Subject: ${subject}\n\n${details}`);
        setNotice("The business contact email is not configured. Your request draft was copied, but it has not been sent.");
      } catch {
        setNotice("The business contact email is not configured, so your request could not be sent.");
      }
      return;
    }
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
    setNotice("Your email app should open with the request ready to review and send.");
  }

  return (
    <form className="booking-request-form" id="inquiry" onSubmit={prepareRequest}>
      <div className="booking-request-intro">
        <p className="editorial-section-kicker">A few details to get us started</p>
        <h2>Start with what<br /><em>you already know.</em></h2>
        <p>Choose a service and share the basics. You can leave anything undecided for the conversation.</p>
        <div className="booking-request-assurance"><Check aria-hidden="true" size={15} /><span>Review the itinerary, price and terms before confirming any booking.</span></div>
      </div>

      <div className="booking-request-fields">
        <section aria-labelledby="booking-details-title" className="booking-form-section">
          <div className="booking-form-section-heading">
            <span>01</span><div><h3 id="booking-details-title">Your travel details</h3><p>What kind of help are you looking for?</p></div>
          </div>
          <div className="booking-form-grid">
            <label className="booking-form-field booking-form-field-wide">
              <span>Choose a service</span>
              <select name="service" onChange={(event) => { setService(event.target.value); setNotice(""); }} value={service}>
                {serviceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <small>{fieldCopy[service]}</small>
            </label>
            <label className="booking-form-field"><span>Starting city or country</span><input autoComplete="country-name" name="origin" placeholder="Where will you travel from?" /></label>
            <label className="booking-form-field"><span>Destination or route</span><input defaultValue={defaultDestination} name="destination" placeholder="Country, city or route" /></label>
            <label className="booking-form-field"><span>Travel dates</span><input name="timing" placeholder="Exact dates or a flexible month" /></label>
            <label className="booking-form-field"><span>Number of travelers</span><input min="1" name="travelers" placeholder="Adults and children" type="number" /></label>

            <AnimatePresence initial={false} mode="wait">
              {(isFlight || isVisa || isPilgrimage || isAsiaTour || isInsurance || isHotel) && (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="booking-service-detail-fields"
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                  key={service}
                  transition={{ duration: reduceMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isFlight && <>
                    <label className="booking-form-field"><span>Journey type</span><select defaultValue="Return" name="journeyType"><option>Return</option><option>One way</option><option>Multi-city</option><option>Not decided</option></select></label>
                    <label className="booking-form-field"><span>Cabin preference</span><select defaultValue="Economy" name="cabin"><option>Economy</option><option>Premium economy</option><option>Business</option><option>First</option><option>Flexible</option></select></label>
                  </>}
                  {isVisa && <label className="booking-form-field"><span>Passport nationality</span><input autoComplete="off" name="nationality" placeholder="Country shown on your passport" /></label>}
                  {isWorkVisa && <label className="booking-form-field"><span>Employer / sponsor <small>if known</small></span><input autoComplete="organization" name="employer" placeholder="Company or sponsor name" /></label>}
                  {isInsurance && <label className="booking-form-field"><span>What would you like to ask about?</span><select defaultValue="Travel insurance options" name="insuranceInterest"><option>Travel insurance options</option><option>Family or group travel</option><option>Existing policy question</option><option>Not decided</option></select></label>}
                  {isHotel && <label className="booking-form-field"><span>Room preference</span><select defaultValue="Not decided" name="roomPreference"><option>Not decided</option><option>Standard room</option><option>Family room</option><option>Suite</option><option>Accessible room</option></select></label>}
                  {isPilgrimage && <label className="booking-form-field"><span>Pilgrimage type</span><select defaultValue={service === "Hajj inquiry" ? "Hajj" : "Umrah"} name="pilgrimageType"><option>Umrah</option><option>Hajj</option></select></label>}
                  {isAsiaTour && <label className="booking-form-field"><span>What are you interested in?</span><select defaultValue="A mix of experiences" name="interests"><option>A mix of experiences</option><option>Culture and heritage</option><option>Nature and landscapes</option><option>Food and local life</option><option>City experiences</option><option>Family travel</option></select></label>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <section aria-labelledby="booking-contact-title" className="booking-form-section">
          <div className="booking-form-section-heading">
            <span>02</span><div><h3 id="booking-contact-title">How to reach you</h3><p>We will use these details to follow up about your request.</p></div>
          </div>
          <div className="booking-form-grid">
            <label className="booking-form-field"><span>Your name</span><input autoComplete="name" name="name" placeholder="Full name" required /></label>
            <label className="booking-form-field"><span>Email address</span><input autoComplete="email" name="email" placeholder="name@example.com" required type="email" /></label>
            <label className="booking-form-field booking-form-field-wide"><span>Phone / WhatsApp <small>optional</small></span><input autoComplete="tel" name="phone" placeholder="Include your country code" type="tel" /></label>
          </div>
        </section>

        <section aria-labelledby="booking-notes-title" className="booking-form-section">
          <div className="booking-form-section-heading">
            <span>03</span><div><h3 id="booking-notes-title">Anything else?</h3><p>Share preferences, questions or details that may help us understand your plans.</p></div>
          </div>
          <label className="booking-form-field booking-form-field-wide"><span>Your notes <small>optional</small></span><textarea name="note" placeholder="For example: flexible dates, preferred cabin, group needs or places you hope to see..." rows={4} /></label>
        </section>

        <div className="booking-form-submit-row">
          <button className="booking-form-submit" type="submit">Prepare my request <ArrowUpRight aria-hidden="true" size={17} /></button>
          <p>This opens your email app so you can review and send the request.</p>
        </div>
        <p aria-live="polite" className="booking-form-status" role="status">{notice}</p>
      </div>
    </form>
  );
}
