import { siteConfig } from "@/config/site";

const message = "Hello Time Py Travel, I would like help planning a trip.";
const phone = siteConfig.whatsappNumber.replace(/\D/g, "");
const whatsappHref = phone
  ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  : `https://wa.me/?text=${encodeURIComponent(message)}`;

export function WhatsAppFloat() {
  return (
    <a
      aria-label="Chat with Time Py Travel on WhatsApp"
      className="whatsapp-float"
      data-tooltip="Chat on WhatsApp"
      href={whatsappHref}
      rel="noopener noreferrer"
      target="_blank"
    >
      <svg aria-hidden="true" className="whatsapp-float-mark" viewBox="0 0 32 32">
        <path d="M16.05 3.2A12.75 12.75 0 0 0 5.1 22.5L3.3 29l6.7-1.76A12.75 12.75 0 1 0 16.05 3.2Zm0 23.2c-2.03 0-4.02-.55-5.76-1.6l-.42-.25-3.98 1.04 1.06-3.87-.27-.42a10.45 10.45 0 1 1 9.37 5.1Zm5.74-7.83c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.69.16-.2.31-.79 1-.97 1.2-.18.2-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.52-.93-.82-1.56-1.84-1.74-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.15-.18.2-.31.31-.51.1-.2.05-.38-.03-.54-.08-.15-.69-1.66-.95-2.28-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.31-1.07 1.05-1.07 2.56s1.1 2.97 1.25 3.17c.15.2 2.16 3.3 5.23 4.62.73.31 1.3.5 1.75.64.74.23 1.41.2 1.94.12.59-.09 1.83-.75 2.09-1.48.26-.74.26-1.36.18-1.49-.08-.13-.28-.2-.59-.36Z" />
      </svg>
    </a>
  );
}
