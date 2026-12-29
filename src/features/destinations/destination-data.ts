export type DestinationRegion = "Europe" | "Asia & Indian Ocean" | "Africa";

export type Destination = {
  slug: string;
  name: string;
  place: string;
  region: DestinationRegion;
  description: string;
  image: `/media/destinations/${string}.webp`;
  imageAlt: string;
  introduction: string;
  planningNote: string;
  moments: readonly { title: string; description: string }[];
  featured?: boolean;
};

export const destinationRegions = ["All places", "Europe", "Asia & Indian Ocean", "Africa"] as const;

export const destinations: Destination[] = [
  {
    slug: "amalfi-coast",
    name: "Amalfi Coast",
    place: "Southern Italy",
    region: "Europe",
    description: "Cliffside villages, coastal paths and broad views over the Mediterranean.",
    image: "/media/destinations/italy/amalfi-coast.webp",
    imageAlt: "A stone coastal path above an Amalfi village and the deep blue Mediterranean",
    introduction: "The Amalfi Coast is best approached as a string of small towns, not a checklist. Choose a base, leave time for the roads and steps between places, and let a long lunch or a sea view set the pace.",
    planningNote: "Town choice and transfers shape how much time you spend moving between stops. Share your preferred towns, travel dates and pace so the route can be discussed realistically.",
    moments: [
      { title: "Choose a home base", description: "Decide whether you want one town for the stay or time split between a few coastal stops." },
      { title: "Keep the route unhurried", description: "Winding roads and steps are part of the coast; plan fewer stops and give transfers enough time." },
      { title: "Leave room for the sea", description: "Balance village visits with a slower afternoon by the water or at a table overlooking it." },
    ],
    featured: true,
  },
  {
    slug: "dolomites",
    name: "The Dolomites",
    place: "Northern Italy",
    region: "Europe",
    description: "Pale limestone peaks, alpine valleys and walks selected for your group's pace.",
    image: "/media/destinations/italy/dolomites.webp",
    imageAlt: "Limestone Dolomite peaks above a quiet alpine meadow and mountain refuge",
    introduction: "The Dolomites reward a well-chosen base. Days can centre on mountain views, valley villages or walks suited to your group, with the landscape changing as the light moves across the limestone peaks.",
    planningNote: "Season, elevation and walking experience affect which routes and mountain services suit your dates. Tell us the month you plan to travel and how active you want the days to be.",
    moments: [
      { title: "Pick the right valley", description: "Your base affects drive times and access to the views or walks you care about most." },
      { title: "Match the day to your group", description: "Share your walking experience and preferred pace so activities can be considered accordingly." },
      { title: "Make space for weather", description: "Mountain conditions can change; a flexible plan leaves room to adjust the day's route." },
    ],
  },
  {
    slug: "cyclades",
    name: "The Cyclades",
    place: "Aegean Sea, Greece",
    region: "Europe",
    description: "Whitewashed island towns, small harbors and Aegean shorelines.",
    image: "/media/destinations/greece/cyclades.webp",
    imageAlt: "A whitewashed Cycladic village and blue-domed chapel above the Aegean Sea",
    introduction: "The Cyclades are a group of islands, so the first choice is how many places to include. A single island makes for a quieter stay; connecting islands adds ferry days and needs a little more room in the schedule.",
    planningNote: "Ferry routes and timetables vary by season and island. Share the islands you have in mind and how many nights you have so transfers can be considered before the itinerary is set.",
    moments: [
      { title: "Choose one island or several", description: "The number of stops changes how much of the trip is spent in transit." },
      { title: "Keep ferry days realistic", description: "Plan around current sailing times and leave a little flexibility between connections." },
      { title: "Make time for the village", description: "Balance beaches and boat trips with an evening in the lanes and a relaxed meal by the harbor." },
    ],
  },
  {
    slug: "baa-atoll",
    name: "Baa Atoll",
    place: "Maldives",
    region: "Asia & Indian Ocean",
    description: "A Maldives island stay shaped around lagoon time, resort choice and transfers.",
    image: "/media/destinations/maldives/baa-atoll.webp",
    imageAlt: "Palm-lined white sand and a clear turquoise lagoon in the Maldives",
    introduction: "Baa Atoll suits a stay built around the water and the island you choose. Resort style, meal arrangements and the transfer from your arrival point all influence the shape and cost of the trip.",
    planningNote: "Transfer type and journey time depend on the selected property and current arrangements. Share your arrival details, preferred stay style and travel dates when requesting options.",
    moments: [
      { title: "Choose the stay first", description: "Compare the atmosphere and inclusions you want before deciding how many nights to spend on the island." },
      { title: "Account for transfers", description: "Arrival timing and transfer arrangements can affect the first and last day of the stay." },
      { title: "Keep the pace open", description: "Leave time for the lagoon, rest and any activities offered by the property you select." },
    ],
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    place: "Japan",
    region: "Asia & Indian Ocean",
    description: "Temple grounds, traditional streets and neighbourhoods best explored at a considered pace.",
    image: "/media/destinations/japan/kyoto.webp",
    imageAlt: "A stone path leading through a quiet Kyoto temple garden in autumn",
    introduction: "Kyoto is easier to enjoy when the day is organised by neighbourhood rather than a long list of sights. Allow time for temple grounds, traditional streets and the quieter walk between them.",
    planningNote: "Seasonal interest and busy periods can affect how much fits into a day. Share the dates, places you hope to see and preferred pace to discuss a practical route.",
    moments: [
      { title: "Start with one area", description: "Pair nearby stops so you can spend more time exploring and less time crossing the city." },
      { title: "Leave space between sights", description: "Small streets, local shops and a quiet garden often need unplanned time." },
      { title: "Balance popular places", description: "Plan the day around opening details and expected crowds, with a calmer stop in between." },
    ],
  },
  {
    slug: "serengeti",
    name: "The Serengeti",
    place: "Tanzania",
    region: "Africa",
    description: "Wide savanna horizons, early drives and wildlife viewing shaped by natural conditions.",
    image: "/media/destinations/tanzania/serengeti.webp",
    imageAlt: "Elephants moving across the Serengeti plains beneath acacia trees at dawn",
    introduction: "A Serengeti safari is shaped by where you stay, how far you travel between areas and the conditions on the day. Early drives can bring a different light, but wildlife sightings are never guaranteed.",
    planningNote: "Season, camp location and drive times matter when choosing a route. Share your travel window and preferred comfort level so possible areas and logistics can be discussed without promising wildlife encounters.",
    moments: [
      { title: "Plan around the camp", description: "Your base affects daily drive times and which areas are practical to explore." },
      { title: "Let conditions guide the day", description: "Wildlife moves freely, so sightings vary. A flexible route keeps the experience grounded in what is happening." },
      { title: "Balance drives and downtime", description: "Build in time to rest between early starts and longer days on the plains." },
    ],
  },
];
