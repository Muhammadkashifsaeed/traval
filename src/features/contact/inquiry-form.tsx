"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { bookingServiceOptions } from "@/features/booking/service-options";

const serviceOptions: readonly string[] = bookingServiceOptions;

export function InquiryForm({ defaultService = "Trip planning", defaultDestination = "" }: { defaultService?: string; defaultDestination?: string }) {
  const [notice, setNotice] = useState("");

  async function prepareInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "Not provided").trim();
    const service = String(form.get("service") ?? "Trip planning");
    const origin = String(form.get("origin") ?? "Not provided").trim();
    const destination = String(form.get("destination") ?? "I am still deciding");
    const timing = String(form.get("timing") ?? "Not decided yet").trim();
    const travelers = String(form.get("travelers") ?? "Not provided");
    const note = String(form.get("note") ?? "").trim();
    const subject = `${service} request${destination ? ` · ${destination}` : ""}`;
    const body = [
      `Hello, my name is ${name}.`,
      `You can reach me at ${email}.`,
      `Phone / WhatsApp: ${phone}.`,
      `Service: ${service}.`,
      `Starting from: ${origin}.`,
      `Destination or route: ${destination || "Not decided yet"}.`,
      `My timing is: ${timing}.`,
      `Travelers: ${travelers}.`,
      "",
      note,
    ].join("\n");

    if (!siteConfig.contactEmail) {
      try {
        await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
        setNotice("The business contact email is not configured. Your inquiry draft was copied, but it has not been sent.");
      } catch {
        setNotice("The business contact email is not configured, so your inquiry could not be sent.");
      }
      return;
    }
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with your inquiry ready to review and send.");
  }

  return (
    <form className="inquiry-form" id="inquiry" onSubmit={prepareInquiry}>
      <div className="inquiry-form-heading">
        <p className="editorial-section-kicker">A few first details</p>
        <h2>Tell us what<br /><em>you have in mind.</em></h2>
        <p>Choose the kind of travel support you need. Share what you know so far and leave the rest for the conversation.</p>
      </div>
      <div className="inquiry-form-fields">
        <label className="inquiry-field"><span>Your name</span><input autoComplete="name" name="name" placeholder="How should we address you?" required /></label>
        <label className="inquiry-field"><span>Your email</span><input autoComplete="email" name="email" placeholder="Where can we write back?" required type="email" /></label>
        <label className="inquiry-field"><span>What do you need?</span><select defaultValue={serviceOptions.includes(defaultService) ? defaultService : "Trip planning"} name="service">{serviceOptions.map((service) => <option key={service}>{service}</option>)}</select></label>
        <label className="inquiry-field"><span>Phone / WhatsApp <small>optional</small></span><input autoComplete="tel" name="phone" placeholder="Include your country code" type="tel" /></label>
        <label className="inquiry-field"><span>Starting from</span><input autoComplete="country-name" defaultValue="" name="origin" placeholder="City or country" /></label>
        <label className="inquiry-field"><span>Destination or route</span><input defaultValue={defaultDestination} name="destination" placeholder="Country, city or route" /></label>
        <label className="inquiry-field"><span>Travel dates</span><input name="timing" placeholder="Exact dates or a rough season" /></label>
        <label className="inquiry-field"><span>Number of travelers</span><input min="1" name="travelers" placeholder="Adults and children" type="number" /></label>
        <label className="inquiry-field inquiry-field-wide"><span>Share any travel notes</span><textarea name="note" placeholder="Preferred timing, cabin, accessibility, group details or anything else..." rows={4} /></label>
        <div className="inquiry-submit-row">
          <button className="inquiry-submit" type="submit">Prepare your note <span aria-hidden="true">↗</span></button>
          <p>Your email app opens so you can review and send the note yourself.</p>
        </div>
        <p aria-live="polite" className="inquiry-status" role="status">{notice}</p>
      </div>
    </form>
  );
}
