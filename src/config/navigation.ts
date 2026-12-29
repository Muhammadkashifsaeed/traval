export type MenuLinkItem = { label: string; href: string; note?: string };
export type MenuSection = { id: string; label: string; href: string; links: readonly MenuLinkItem[] };

export const menuSections: readonly MenuSection[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    links: [
      { label: "Plan / book a journey", href: "/booking", note: "Begin with what you know" },
      { label: "Explore destinations", href: "/destinations", note: "Places across the world" },
      { label: "Explore travel services", href: "/services", note: "Support for every journey" },
    ],
  },
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    links: [
      { label: "Amalfi Coast", href: "/destinations/amalfi-coast", note: "Southern Italy" },
      { label: "Kyoto", href: "/destinations/kyoto", note: "Japan" },
      { label: "Baa Atoll", href: "/destinations/baa-atoll", note: "Maldives" },
      { label: "The Dolomites", href: "/destinations/dolomites", note: "Northern Italy" },
    ],
  },
  {
    id: "pilgrimage",
    label: "Hajj & Umrah",
    href: "/hajj-umrah",
    links: [
      { label: "Hajj inquiry", href: "/booking?service=Hajj%20inquiry", note: "Start a pilgrimage request" },
      { label: "Umrah inquiry", href: "/booking?service=Umrah%20inquiry", note: "Share your travel window" },
      { label: "Pilgrimage services", href: "/hajj-umrah", note: "View Hajj & Umrah support" },
    ],
  },
  {
    id: "asia",
    label: "Asia tours",
    href: "/asia-tours",
    links: [
      { label: "Japan", href: "/booking?service=Asia%20tour&destination=Japan", note: "Cities, gardens and culture" },
      { label: "Thailand", href: "/booking?service=Asia%20tour&destination=Thailand", note: "Temple mornings, island days" },
      { label: "Vietnam", href: "/booking?service=Asia%20tour&destination=Vietnam", note: "Riverside and old towns" },
      { label: "Explore Asia tours", href: "/asia-tours", note: "Shape your own itinerary" },
    ],
  },
  {
    id: "services",
    label: "Travel services",
    href: "/services",
    links: [
      { label: "Visit visas", href: "/visa-services", note: "Worldwide destination support" },
      { label: "Flight requests", href: "/flights", note: "Routes, dates and ticketing" },
      { label: "Hotel booking", href: "/hotel-booking", note: "Find a stay for your trip" },
      { label: "Travel insurance", href: "/travel-insurance", note: "Ask about travel cover" },
      { label: "GCC freelance visas", href: "/gcc-freelance-visas", note: "UAE, Saudi Arabia, Qatar and more" },
    ],
  },
  {
    id: "discover",
    label: "Discover",
    href: "/experiences",
    links: [
      { label: "Our story", href: "/our-story", note: "A considered way to travel" },
      { label: "Journeys", href: "/journeys", note: "Ideas for your next trip" },
      { label: "Travel journal", href: "/journal", note: "Notes and inspiration" },
      { label: "Get in touch", href: "/contact", note: "Talk through your plans" },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    links: [
      { label: "Send an inquiry", href: "/contact", note: "We will help with next steps" },
      { label: "Plan / book a trip", href: "/booking", note: "Tell us where you want to go" },
      { label: "Flight requests", href: "/flights", note: "Start with your route" },
    ],
  },
];
