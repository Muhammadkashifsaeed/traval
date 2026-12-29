export type EditorialCard = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

export type EditorialPageContent = {
  title: string;
  titleAccent: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  sectionKicker: string;
  sectionTitle: string;
  sectionCopy: string;
  cards: EditorialCard[];
  cardAction?: string;
  invitation?: { kicker: string; title: string; copy: string; action: string; href?: string };
};

export const editorialPages: Record<string, EditorialPageContent> = {
  services: {
    title: "Everything for",
    titleAccent: "the way there.",
    eyebrow: "Travel services",
    description: "Explore Hajj and Umrah, Asia tours, air ticketing, travel insurance, hotel booking, worldwide visit visa inquiries and GCC freelance visa guidance.",
    image: "/media/services/air-travel.webp",
    imageAlt: "Airplane wing above soft clouds at sunrise",
    sectionKicker: "A considered collection of travel services",
    sectionTitle: "Everything you need for the journey.",
    sectionCopy: "From Umrah and air ticketing to travel insurance, hotel stays and visa inquiries, choose what you need and share your destination, dates and traveler details to begin.",
    cardAction: "View service",
    cards: [
      { index: "01", eyebrow: "Pilgrimage travel", title: "Hajj & Umrah services", description: "Begin with your preferred travel window, group size, departure city and accommodation needs for Makkah and Madinah.", image: "/media/services/service-umrah-card.webp", imageAlt: "The Kaaba in Masjid al-Haram at dawn", href: "/hajj-umrah" },
      { index: "02", eyebrow: "Across Asia", title: "Asia tours", description: "Explore Japan, Thailand, Vietnam and Indonesia with a trip shaped around your interests, dates and preferred pace.", image: "/media/services/service-asia-card.webp", imageAlt: "Lantern-lit Hoi An riverside at blue hour", href: "/asia-tours" },
      { index: "03", eyebrow: "Air ticketing", title: "Flights, thoughtfully planned", description: "Request one-way, return or multi-city flight options with your route, dates, traveler count and cabin preference.", image: "/media/services/service-flight-card.webp", imageAlt: "Passenger aircraft flying above soft sunrise clouds", href: "/flights" },
      { index: "04", eyebrow: "Travel insurance", title: "Travel with more peace of mind", description: "Ask about travel insurance options for your trip. Share your destination, travel dates and traveler details so available cover can be discussed.", image: "/media/services/travel-insurance.webp", imageAlt: "Travel essentials, map and an abstract shield on a phone arranged on a desk", href: "/travel-insurance" },
      { index: "05", eyebrow: "Hotel booking", title: "A stay that feels right", description: "Tell us where you are going, your dates, room needs and number of guests to start a hotel booking inquiry.", image: "/media/services/hotel-booking.webp", imageAlt: "A warm boutique hotel suite with a coastal view at sunset", href: "/hotel-booking" },
      { index: "06", eyebrow: "Worldwide visit visas", title: "Visit visa inquiries", description: "Ask about Dubai, Saudi Arabia, Qatar, Oman, Bahrain, Malaysia and other destinations. Requirements depend on your passport and travel purpose.", image: "/media/services/visit-visa-worldwide.webp", imageAlt: "A green travel document and world map arranged on a desk", href: "/visa-services" },
      { index: "07", eyebrow: "GCC freelance visas", title: "Work independently in the Gulf", description: "Start a freelance visa inquiry for Dubai, Saudi Arabia, Qatar, Bahrain or Oman. Share your destination and work profile; eligibility and authorization follow official processes.", image: "/media/services/gcc-freelance.webp", imageAlt: "An independent professional reviewing travel plans beside a Dubai skyline", href: "/gcc-freelance-visas" },
    ],
    invitation: { kicker: "Ready to get started?", title: "Tell us what you need.", copy: "Share your route, dates and service. We will review the request with you before any booking is confirmed.", action: "Start a travel request" },
  },
  "asia-tours": {
    title: "Asia, at",
    titleAccent: "your own pace.",
    eyebrow: "Tours across Asia",
    description: "Explore tour ideas for Japan, Thailand, Vietnam and Indonesia. Tell us which places interest you, when you hope to travel and what pace suits your group.",
    image: "/media/services/asia-kyoto.webp",
    imageAlt: "Travelers walking through a quiet Kyoto lane beneath spring blossom",
    sectionKicker: "Four places to start exploring",
    sectionTitle: "Choose a first direction.",
    sectionCopy: "These country highlights are starting points, not fixed packages. Share your dates, group size and interests to discuss a route, inclusions and current availability for your trip.",
    cardAction: "Request this tour",
    cards: [
      { index: "01", eyebrow: "Japan", title: "Old lanes, new discoveries", description: "Pair Kyoto's quieter temple paths with the city details and modern energy you want to experience.", image: "/media/destinations/japan/kyoto.webp", imageAlt: "A quiet Kyoto garden path framed by autumn leaves", href: "/booking?service=Asia%20tour&destination=Japan" },
      { index: "02", eyebrow: "Thailand", title: "Temple mornings, island days", description: "Shape a trip around culture, food, city life or time by the water, at the pace that suits you.", image: "/media/services/asia-thailand-card.webp", imageAlt: "A peaceful northern Thailand temple courtyard in morning light", href: "/booking?service=Asia%20tour&destination=Thailand" },
      { index: "03", eyebrow: "Vietnam", title: "Along the river, into the day", description: "Explore a mix of historic streets, river life and the landscapes you have been curious about.", image: "/media/services/asia-vietnam-card.webp", imageAlt: "Hoi An lanterns reflecting along the river at blue hour", href: "/booking?service=Asia%20tour&destination=Vietnam" },
      { index: "04", eyebrow: "Indonesia", title: "Green mornings, island light", description: "Start with Bali or tell us which islands and experiences you hope to make room for.", image: "/media/services/asia-indonesia-card.webp", imageAlt: "Green Bali rice terraces at sunrise", href: "/booking?service=Asia%20tour&destination=Indonesia" },
    ],
    invitation: { kicker: "Have a country in mind?", title: "Make room for what matters.", copy: "Send your preferred dates, travelers and interests. Route ideas, availability and pricing can be discussed for your request.", action: "Request an Asia tour" },
  },
  "hotel-booking": {
    title: "Find a stay that",
    titleAccent: "fits the journey.",
    eyebrow: "Hotel booking",
    description: "Share your destination, stay dates, number of guests and room preferences to begin a hotel booking inquiry shaped around your trip.",
    image: "/media/services/hotel-booking.webp",
    imageAlt: "A warm boutique hotel suite with a coastal view at sunset",
    sectionKicker: "A stay starts with the right details",
    sectionTitle: "Location, dates and the way you travel.",
    sectionCopy: "Tell us which area you want to stay in, when you arrive and leave, how many guests are travelling and what matters in a room. We can discuss suitable options and current availability for your request.",
    cardAction: "Ask about this detail",
    cards: [
      { index: "01", eyebrow: "Where to stay", title: "Choose the right location", description: "Share the neighbourhood, landmark or area you want to be near, plus any transport needs that matter to your trip.", image: "/media/destinations/italy/amalfi-coast.webp", imageAlt: "A coastal town and hotel area along the Amalfi Coast", href: "/booking?service=Hotel%20booking" },
      { index: "02", eyebrow: "Room preferences", title: "Make room for your needs", description: "Tell us how many rooms and beds you need, who is travelling and any accessibility or family requirements to consider.", image: "/media/services/hotel-booking.webp", imageAlt: "A thoughtfully prepared hotel room with a view", href: "/booking?service=Hotel%20booking" },
      { index: "03", eyebrow: "Stay dates", title: "Set the travel window", description: "Add check-in and check-out dates, flexibility and any arrival timing details so availability can be checked accurately.", image: "/media/destinations/maldives/baa-atoll.webp", imageAlt: "A resort stay beside the turquoise water of the Maldives", href: "/booking?service=Hotel%20booking" },
    ],
    invitation: { kicker: "Have a destination in mind?", title: "Start with your stay.", copy: "Share your dates, guests, preferred location and room needs. We will review the request with you before any hotel booking is confirmed.", action: "Request hotel options", href: "/booking?service=Hotel%20booking" },
  },
  "travel-insurance": {
    title: "Travel with",
    titleAccent: "more confidence.",
    eyebrow: "Travel insurance",
    description: "Ask about travel insurance for your journey. Share the destination, travel dates and traveller details so available options can be discussed.",
    image: "/media/services/travel-insurance.webp",
    imageAlt: "Travel essentials, a map and an abstract protection symbol arranged on a desk",
    sectionKicker: "Understand the cover before you travel",
    sectionTitle: "Start with your trip and your questions.",
    sectionCopy: "Available plans, benefits, exclusions and eligibility vary by provider and traveller. Share the trip details and the protection questions you want answered so the appropriate options and policy documents can be reviewed with you.",
    cardAction: "Ask about this detail",
    cards: [
      { index: "01", eyebrow: "Your itinerary", title: "Where and when you travel", description: "Include every destination, your departure and return dates, and whether your itinerary includes multiple countries.", image: "/media/services/air-travel.webp", imageAlt: "An aircraft travelling above clouds at sunrise", href: "/booking?service=Travel%20insurance" },
      { index: "02", eyebrow: "Travellers", title: "Who needs cover", description: "Share the number of travellers and the age details requested for a quote. Provider eligibility and terms vary.", image: "/media/services/travel-insurance.webp", imageAlt: "Travel planning documents and insurance information on a desk", href: "/booking?service=Travel%20insurance" },
      { index: "03", eyebrow: "Policy details", title: "Review benefits and exclusions", description: "Ask about the policy wording, limits, exclusions and claims process. The insurer's documents determine the cover provided.", image: "/media/services/hotel-booking.webp", imageAlt: "Travel preparation items arranged in a hotel room", href: "/booking?service=Travel%20insurance" },
    ],
    invitation: { kicker: "Preparing for a trip?", title: "Ask about travel cover.", copy: "Send your destination, dates and traveller details. We can help direct your inquiry; final cover, eligibility and claims are subject to the insurer's policy terms.", action: "Request insurance options", href: "/booking?service=Travel%20insurance" },
  },
  "gcc-freelance-visas": {
    title: "Build your next step",
    titleAccent: "across the Gulf.",
    eyebrow: "GCC freelance visa inquiries",
    description: "Start an inquiry about freelance visa pathways in the UAE, Saudi Arabia, Qatar, Bahrain or Oman. Requirements and eligibility depend on the destination and your circumstances.",
    image: "/media/services/gcc-freelance.webp",
    imageAlt: "An independent professional reviewing travel plans beside a Dubai skyline",
    sectionKicker: "Freelance pathways vary by destination",
    sectionTitle: "Share your work profile and destination.",
    sectionCopy: "Tell us where you hope to work, what kind of freelance work you do and what sponsor or permit information you already have. We can help organise the inquiry and clarify what to verify through current official guidance.",
    cardAction: "Ask about this detail",
    cards: [
      { index: "01", eyebrow: "Choose a destination", title: "UAE, Saudi Arabia and more", description: "Tell us whether you are asking about the UAE, Saudi Arabia, Qatar, Bahrain or Oman so the inquiry starts in the right place.", image: "/media/services/country-uae-card.webp", imageAlt: "Dubai skyline across the creek in warm late afternoon light", href: "/booking?service=GCC%20freelance%20visa%20inquiry" },
      { index: "02", eyebrow: "Describe your work", title: "Give context on your profile", description: "Include your profession, experience, client or employer details if relevant, and the kind of activity you plan to carry out.", image: "/media/services/gcc-freelance.webp", imageAlt: "An independent professional reviewing work and travel plans", href: "/booking?service=GCC%20freelance%20visa%20inquiry" },
      { index: "03", eyebrow: "Check current requirements", title: "Review the official process", description: "Permits, sponsorship, documents and eligibility differ across countries and can change. Decisions are made by the relevant authorities.", image: "/media/services/visit-visa-worldwide.webp", imageAlt: "A travel document and planning papers on a desk", href: "/booking?service=GCC%20freelance%20visa%20inquiry" },
    ],
    invitation: { kicker: "Have a destination in mind?", title: "Start a freelance visa inquiry.", copy: "Share your destination and work profile. We can help organise your questions while current eligibility and authorisation are confirmed through official channels.", action: "Discuss GCC freelance visas", href: "/booking?service=GCC%20freelance%20visa%20inquiry" },
  },
  "visa-services": {
    title: "One step",
    titleAccent: "closer to go.",
    eyebrow: "Visa assistance",
    description: "Start worldwide visit visa inquiries for Dubai, Saudi Arabia, Qatar, Oman, Bahrain, Malaysia and more, or ask about GCC freelance visa pathways. Requirements depend on nationality, purpose and current official guidance.",
    image: "/media/services/visa-planning-green.webp",
    imageAlt: "A green passport-style travel booklet with blank visa papers on a desk",
    sectionKicker: "Begin with the details that matter",
    sectionTitle: "Purpose and passport shape the request.",
    sectionCopy: "Ask about worldwide visit visa inquiries for Dubai, Saudi Arabia, Qatar, Oman, Bahrain, Malaysia and more, or start a GCC freelance visa inquiry for Dubai, Saudi Arabia, Qatar, Bahrain and Oman. Share your passport nationality, purpose and dates; current requirements and decisions come from the relevant authorities.",
    cardAction: "View country services",
    cards: [
      { index: "01", eyebrow: "Gulf region", title: "United Arab Emirates", description: "Start a visit, work-related travel or flight inquiry for the UAE.", image: "/media/services/country-uae-card.webp", imageAlt: "Dubai skyline across the creek in warm late afternoon light", href: "/country-services/uae" },
      { index: "02", eyebrow: "Gulf region", title: "Saudi Arabia", description: "Explore visit, pilgrimage and travel support inquiries for Saudi Arabia.", image: "/media/services/country-saudi-card.webp", imageAlt: "AlUla sandstone cliffs and heritage landscape at sunrise", href: "/country-services/saudi-arabia" },
      { index: "03", eyebrow: "Gulf region", title: "Qatar", description: "Start a visit, work-related travel or flight inquiry for Qatar.", image: "/media/services/country-qatar-card.webp", imageAlt: "Doha skyline reflected across the Corniche at blue hour", href: "/country-services/qatar" },
      { index: "04", eyebrow: "East Asia", title: "China", description: "Find a starting point for visit, work-related travel and flight inquiries.", image: "/media/services/country-china-card.webp", imageAlt: "The Great Wall of China across a mountain ridge in morning light", href: "/country-services/china" },
      { index: "05", eyebrow: "East Asia", title: "Japan", description: "Bring together your Japan travel plans, visa questions and flight request.", image: "/media/destinations/japan/kyoto.webp", imageAlt: "A quiet Kyoto garden path framed by autumn leaves", href: "/country-services/japan" },
      { index: "06", eyebrow: "Worldwide visit visas", title: "Dubai, Saudi, Qatar and more", description: "Start a visit visa inquiry for Dubai, Saudi Arabia, Qatar, Oman, Bahrain, Malaysia and other destinations. Requirements vary by nationality and purpose.", image: "/media/services/visit-visa-worldwide.webp", imageAlt: "A green travel document and world map arranged on a desk", href: "/booking?service=Visit%20visa%20inquiry" },
      { index: "07", eyebrow: "GCC freelance visas", title: "Freelance work inquiries", description: "Ask about freelance visa pathways for Dubai, Saudi Arabia, Qatar, Bahrain or Oman. Eligibility and authorization are determined through official processes.", image: "/media/services/gcc-freelance.webp", imageAlt: "An independent professional reviewing travel plans beside a Dubai skyline", href: "/booking?service=GCC%20freelance%20visa%20inquiry" },
    ],
    invitation: { kicker: "Preparing to travel?", title: "Start with your visa question.", copy: "Share the destination, passport nationality, travel purpose and timing. We will help you organize the inquiry; eligibility and approval are determined by the relevant authority.", action: "Ask about visa assistance" },
  },
  flights: {
    title: "A smoother",
    titleAccent: "way to take off.",
    eyebrow: "Flight booking requests",
    description: "Request flight options by sharing your departure city, destination, dates, traveler count and cabin preference. Fares and seats depend on live availability.",
    image: "/media/services/air-travel.webp",
    imageAlt: "Airplane wing above soft clouds at sunrise",
    sectionKicker: "Help us understand your route",
    sectionTitle: "One way, return or multi-city.",
    sectionCopy: "Send your departure and arrival cities, preferred dates, traveler count and cabin. If you have flexible dates or more than one stop, include those details; fares and seat availability are checked for your requested itinerary.",
    cardAction: "Start a flight request",
    cards: [
      { index: "01", eyebrow: "One-way or return", title: "A route that fits", description: "Start with the cities and dates you have in mind. If your plans are flexible, include that too.", image: "/media/destinations/italy/amalfi-coast.webp", imageAlt: "Amalfi Coast village overlooking the Mediterranean Sea", href: "/booking?service=Flight%20booking" },
      { index: "02", eyebrow: "Families and groups", title: "Keep everyone together", description: "Include your group size and any seating or timing preferences when you share your flight request.", image: "/media/destinations/japan/kyoto.webp", imageAlt: "A quiet Kyoto garden path framed by autumn leaves", href: "/booking?service=Flight%20booking" },
      { index: "03", eyebrow: "Connected travel", title: "More than one stop", description: "For multi-city travel, share each stop you already know and we can start from that outline.", image: "/media/services/country-uae-card.webp", imageAlt: "Dubai skyline along the creek at late afternoon", href: "/booking?service=Flight%20booking" },
    ],
    invitation: { kicker: "Have a route in mind?", title: "Let's check the way there.", copy: "Share dates, traveler details and cabin preference so we can discuss flight options available for your request.", action: "Start a flight request" },
  },
  experiences: {
    title: "Travel, felt",
    titleAccent: "more deeply.",
    eyebrow: "Experiences, with feeling",
    description: "The best part of a journey is often a single moment. We make room for the ones that feel like they could only happen to you.",
    image: "/media/destinations/greece/cyclades.webp",
    imageAlt: "Sunlit whitewashed Cycladic houses looking out across the Aegean Sea",
    sectionKicker: "Follow what moves you",
    sectionTitle: "Begin with a feeling.",
    sectionCopy: "Explore a coastal stay, a mountain escape or a safari landscape. Use these places as inspiration, then share your preferred dates, group and travel style to discuss practical options.",
    invitation: { kicker: "Have a place in mind?", title: "Make the details personal.", copy: "Tell us where you are drawn to, when you can travel and who is coming. We can discuss an itinerary outline around those priorities.", action: "Discuss a trip" },
    cards: [
      { index: "01", eyebrow: "Sea and shore", title: "By the water's edge", description: "Trade a fixed schedule for salt air, quiet coves and the freedom to follow the coastline slowly.", image: "/media/destinations/greece/cyclades.webp", imageAlt: "Cycladic village above the Aegean", href: "/destinations/cyclades" },
      { index: "02", eyebrow: "High country", title: "A little closer to the sky", description: "Find your own pace among pale peaks, open meadows and the changing light of the Dolomites.", image: "/media/destinations/italy/dolomites.webp", imageAlt: "Dolomite peaks rising above a quiet alpine meadow", href: "/destinations/dolomites" },
      { index: "03", eyebrow: "Wild places", title: "Let the landscape lead", description: "Make space for early light, wide horizons and the unhurried art of looking a little longer.", image: "/media/destinations/tanzania/serengeti.webp", imageAlt: "Elephants moving across the Serengeti plains at dawn", href: "/destinations/serengeti" },
    ],
  },
  journeys: {
    title: "A route",
    titleAccent: "of your own.",
    eyebrow: "Journeys, thoughtfully shaped",
    description: "No ready-made itinerary can know what matters to you. These are starting points for journeys shaped around your pace, people and sense of wonder.",
    image: "/media/destinations/italy/amalfi-coast.webp",
    imageAlt: "A quiet path overlooking the Amalfi coastline at blue hour",
    sectionKicker: "A few ways to begin",
    sectionTitle: "The outline is yours to change.",
    sectionCopy: "Choose a destination and travel window, then tell us your group size and priorities. These ideas are a starting point; itinerary details and availability are discussed for each request.",
    invitation: { kicker: "Ready to shape the outline?", title: "Start with your route.", copy: "Share the places, dates, travel party and preferences you already know. We can discuss a practical itinerary and current options.", action: "Plan a journey" },
    cards: [
      { index: "01", eyebrow: "Italy · Coast and countryside", title: "The long way along", description: "A slower passage through the Amalfi Coast, with room for the little towns and long lunches in between.", image: "/media/destinations/italy/amalfi-coast.webp", imageAlt: "Amalfi Coast and hillside village above the Mediterranean", href: "/destinations/amalfi-coast" },
      { index: "02", eyebrow: "Japan · Garden and city", title: "Kyoto, in the quieter hours", description: "Let the day open gently, with thoughtful time for temple gardens, small lanes and the city after dusk.", image: "/media/destinations/japan/kyoto.webp", imageAlt: "A stone path through a quiet Kyoto garden in autumn", href: "/destinations/kyoto" },
      { index: "03", eyebrow: "Indian Ocean · Island time", title: "A softer kind of elsewhere", description: "A considered escape to clear water and open days, with as much stillness as you want to find.", image: "/media/destinations/maldives/baa-atoll.webp", imageAlt: "Palm-lined white sand beside a clear Maldives lagoon", href: "/destinations/baa-atoll" },
    ],
  },
  journal: {
    title: "Notes from",
    titleAccent: "the elsewhere.",
    eyebrow: "The travel journal",
    description: "A collection of thoughts on place, pace and the small details that make a journey stay with you.",
    image: "/media/destinations/japan/kyoto.webp",
    imageAlt: "A still garden path in Kyoto, framed by autumn leaves",
    sectionKicker: "Destination notes",
    sectionTitle: "Ideas for places worth knowing.",
    sectionCopy: "Browse notes on the Cyclades, Kyoto and the Amalfi Coast, then open a destination to explore its character and travel ideas.",
    invitation: { kicker: "Found somewhere you'd like to explore?", title: "Take the next step.", copy: "Tell us your preferred timing and what you would like to experience. We can discuss a trip request around the destination you chose.", action: "Plan this trip" },
    cardAction: "Explore destination",
    cards: [
      { index: "01", eyebrow: "Aegean Sea · Place notes", title: "The pleasure of taking the long way", description: "In the Cyclades, the loveliest discoveries often happen between the harbor and wherever you thought you were going.", image: "/media/destinations/greece/cyclades.webp", imageAlt: "Whitewashed Cycladic buildings above the Aegean", href: "/destinations/cyclades" },
      { index: "02", eyebrow: "Japan · A slower rhythm", title: "A garden asks you to look again", description: "In Kyoto, a quiet path can say more than a day spent chasing every landmark. Here's how to leave room for that feeling.", image: "/media/destinations/japan/kyoto.webp", imageAlt: "A quiet garden path in Kyoto", href: "/destinations/kyoto" },
      { index: "03", eyebrow: "Southern Italy · On the coast", title: "When the afternoon belongs to the sea", description: "Along the Amalfi Coast, let the light, the water and an unhurried table decide what the afternoon becomes.", image: "/media/destinations/italy/amalfi-coast.webp", imageAlt: "An Amalfi village above the deep blue sea", href: "/destinations/amalfi-coast" },
    ],
  },
};
