export type CountryTravelService = {
  slug: string;
  name: string;
  region: string;
  image: string;
  imageAlt: string;
  introduction: string;
};

export const countryTravelServices: CountryTravelService[] = [
  {
    slug: "uae",
    name: "United Arab Emirates",
    region: "Gulf region",
    image: "/media/services/country-uae.webp",
    imageAlt: "Dubai skyline across the creek in warm late afternoon light",
    introduction: "Planning a Dubai holiday, visiting family in the UAE, exploring a work-related inquiry or arranging flights? Share your passport nationality, purpose and preferred dates so we can help shape the right next conversation.",
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    region: "Gulf region",
    image: "/media/services/umrah-makkah.webp",
    imageAlt: "Masjid al-Haram and the Kaaba at first light",
    introduction: "For Saudi Arabia, choose a visit, Hajj or Umrah inquiry, or request flights. Share your travel window, departure city and group details so we can understand what you need.",
  },
  {
    slug: "qatar",
    name: "Qatar",
    region: "Gulf region",
    image: "/media/services/country-qatar.webp",
    imageAlt: "Doha's West Bay skyline reflected across the water at blue hour",
    introduction: "For a Qatar visit, work-related travel inquiry or flight request, tell us your purpose, approximate dates and starting city. We will use those details to guide the conversation.",
  },
  {
    slug: "china",
    name: "China",
    region: "East Asia",
    image: "/media/services/country-china.webp",
    imageAlt: "The Great Wall of China crossing a forested mountain ridge in morning mist",
    introduction: "If you are considering travel to China, share the cities, dates and purpose you have in mind. You can also start a work-related or flight inquiry from this page.",
  },
  {
    slug: "japan",
    name: "Japan",
    region: "East Asia",
    image: "/media/services/asia-kyoto.webp",
    imageAlt: "A traditional Kyoto lane with travelers walking beneath spring blossom",
    introduction: "For Japan, share the places you hope to visit, your travel window and passport nationality. You can also ask about a flight request or other travel support.",
  },
];

export const countryVisaOptions = [
  {
    service: "Visit visa inquiry",
    title: "Visit or tourism visa",
    description: "Share your passport nationality, travel purpose and approximate dates. We can help organize the inquiry; current categories and document requirements must be checked against official instructions for your case.",
  },
  {
    service: "Work visa inquiry",
    title: "Work visa inquiry",
    description: "Tell us the destination and any employer or sponsor details you already have. We can help frame the inquiry, while work authorization and decisions remain part of the relevant official process.",
  },
  {
    service: "Flight booking",
    title: "Air ticket request",
    description: "Add your departure city, destination, preferred dates, traveler count and cabin to request flight options. Fares and seats depend on availability when checked.",
  },
] as const;
