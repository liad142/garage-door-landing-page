import { brands } from "./brands";

// PLACEHOLDER phone number. Replace both values before this page goes live.
const PHONE = "+12025550142";
const PHONE_DISPLAY = "(202) 555-0142";

// The brand's own domain, without protocol or "www." (for example "dmvchimney.com").
// Set NEXT_PUBLIC_CHIMNEY_DOMAIN in Vercel once the domain is bought. While it is
// empty the page emits no canonical URL and the domain routes stay inactive.
export const CHIMNEY_DOMAIN = (process.env.NEXT_PUBLIC_CHIMNEY_DOMAIN ?? "")
  .trim()
  .toLowerCase()
  .replace(/^https?:\/\//, "")
  .replace(/^www\./, "")
  .replace(/\/.*$/, "");

export const CHIMNEY_URL = CHIMNEY_DOMAIN ? `https://${CHIMNEY_DOMAIN}` : "";

export function isChimneyHost(host: string | null | undefined) {
  if (!CHIMNEY_DOMAIN || !host) return false;
  const bare = host.split(":")[0].toLowerCase().replace(/^www\./, "");
  return bare === CHIMNEY_DOMAIN;
}

export type ChimneyService = {
  id: string;
  title: string;
  short: string;
  answer: string;
  includes: string[];
  signsTitle: string;
  signs: string[];
  image: { src: string; alt: string };
};

const services: ChimneyService[] = [
  {
    id: "chimney-sweep",
    title: "Chimney sweep and inspection",
    short: "Creosote and blockages cleared from the firebox to the cap, then the whole flue checked.",
    answer:
      "Every wood fire leaves creosote on the inside of the flue. It is flammable, and it builds up with each fire. A sweep removes it and clears out nests, leaves and debris; the inspection checks the liner, damper, smoke chamber and cap so you know the chimney is safe to use.",
    includes: [
      "Full sweep, firebox to cap",
      "Creosote and debris removal",
      "Camera inspection of the flue",
      "Safety inspection",
    ],
    signsTitle: "Book a sweep if",
    signs: [
      "It has been a year since the last inspection",
      "The room smells of smoke when the fireplace is cold",
      "Smoke comes back into the room instead of up the flue",
      "You see black, flaky deposits in the firebox",
      "You are buying or selling the house",
    ],
    image: {
      src: "/images/chimney/sweep.jpg",
      alt: "A chimney sweep with brushes working at a flue on a roof",
    },
  },
  {
    id: "chimney-repair",
    title: "Chimney repair",
    short: "Caps, crowns, liners, brick and mortar: the parts that keep water and heat where they belong.",
    answer:
      "The top of the chimney takes every storm. When the cap, the crown or the mortar joints fail, water gets into the brick and the flue, and small cracks turn into leaks, stained ceilings and loose brick. We repair the part that failed before the damage spreads.",
    includes: [
      "Chimney cap replacement",
      "Crown repair and sealing",
      "Flue liner repair and replacement",
      "Brick and mortar repair (tuckpointing)",
      "Chimney leak repair",
    ],
    signsTitle: "Call about a repair if",
    signs: [
      "There is a water stain on the ceiling or wall beside the chimney",
      "Mortar is crumbling or bricks are loose",
      "The cap is missing, rusted or bent",
      "Pieces of tile or brick are falling into the firebox",
    ],
    image: {
      src: "/images/chimney/chimney.jpg",
      alt: "Two brick chimneys with metal caps on a slate roof",
    },
  },
  {
    id: "air-duct-cleaning",
    title: "Air duct cleaning",
    short: "Dust and debris removed from supply and return ducts, vents and registers.",
    answer:
      "Every room in the house is fed by ducts that run through the walls and floors. Dust, pet hair and construction debris settle inside them and get blown back into the rooms each time the heat or air conditioning runs. Cleaning removes that build-up from the whole system.",
    includes: [
      "Whole-home HVAC duct cleaning",
      "Supply and return runs",
      "Vents, registers and grilles",
    ],
    signsTitle: "Worth a cleaning if",
    signs: [
      "Dust blows out of the vents when the system starts",
      "You have just finished a renovation",
      "You have moved into a house and don't know its history",
      "Pets or allergies make dust a bigger problem",
    ],
    image: {
      src: "/images/chimney/ducts.jpg",
      alt: "A ceiling air diffuser fed by a white duct",
    },
  },
  {
    id: "dryer-vent-cleaning",
    title: "Dryer vent cleaning",
    short: "Lint cleared from the whole line between the dryer and the outside wall.",
    answer:
      "The lint trap does not catch everything. Lint that gets past it collects in the vent line between the dryer and the outside wall. A clogged line makes every load take longer and raises the risk of a fire. We clean the full length of the line, not just the ends.",
    includes: [
      "Lint removed from the whole vent line",
      "Outside vent hood cleared",
    ],
    signsTitle: "Clean the vent if",
    signs: [
      "Clothes need two cycles to dry",
      "The dryer or the laundry room gets very hot",
      "You smell something burning when the dryer runs",
      "The outside flap barely opens while the dryer is on",
    ],
    image: {
      src: "/images/chimney/dryer.jpg",
      alt: "A washer and dryer in a laundry room with the dryer vent hose running up the wall",
    },
  },
];

export const chimney = {
  slug: "chimney",
  name: "DMV Chimney & Airduct",
  phone: PHONE,
  phoneDisplay: PHONE_DISPLAY,
  // Same lead inbox as the garage brands until the owner supplies another.
  email: brands.dmv.email,
  area: "DC, Maryland & Virginia",
  facts: [
    "Licensed and insured",
    "Same-day appointments, 7 days a week",
    "Free estimates",
  ],
  services,
  // Owner to confirm. Shown as coverage examples, not as separate offices.
  areas: [
    {
      region: "Washington, DC",
      places: ["Capitol Hill", "Georgetown", "Cleveland Park", "Upper Northwest", "and the rest of the District"],
    },
    {
      region: "Maryland",
      places: ["Bethesda", "Chevy Chase", "Silver Spring", "Takoma Park", "Rockville", "Potomac", "Kensington"],
    },
    {
      region: "Virginia",
      places: ["Arlington", "Alexandria", "McLean", "Falls Church", "Fairfax", "Vienna"],
    },
  ],
  steps: [
    {
      title: "Call or send the form",
      body: "Tell us what is going on. A smoky smell, a leak, dusty vents or a slow dryer is enough to start.",
    },
    {
      title: "Pick a time",
      body: "We book same-day appointments seven days a week, so it can often be today.",
    },
    {
      title: "Free estimate first",
      body: "We look at the problem and tell you what it needs and what it costs before any work starts.",
    },
    {
      title: "The work gets done",
      body: "We clean or repair what you agreed to and tell you what we found.",
    },
  ],
  why: [
    {
      figure: "Once a year",
      text: "The national fire code for chimneys, NFPA 211, calls for chimneys, fireplaces and vents to be inspected at least once a year and cleaned as needed.",
      source: { label: "CSIA, citing NFPA 211", href: "https://www.csia.org/inspections.htm" },
    },
    {
      figure: "2,900",
      text: "Clothes dryer fires in US homes are reported to fire departments each year. Failure to clean was the leading factor, behind 34% of them.",
      source: {
        label: "U.S. Fire Administration, 2008–2010 data",
        href: "https://www.usfa.fema.gov/downloads/pdf/statistics/v13i7.pdf",
      },
    },
    {
      figure: "Before you buy",
      text: "A more detailed Level 2 chimney inspection is recommended when a home is sold or changes hands, and after a chimney fire or storm damage.",
      source: { label: "CSIA inspection levels", href: "https://www.csia.org/inspections.htm" },
    },
  ],
  formServices: [
    "Chimney sweep and inspection",
    "Chimney repair",
    "Air duct cleaning",
    "Dryer vent cleaning",
    "Not sure yet",
  ],
  faqs: [
    {
      question: "How often should a chimney be swept?",
      answer:
        "Have it inspected once a year, and swept when the inspection finds creosote or debris. That is what the national fire code for chimneys (NFPA 211) recommends. If you burn wood often, expect to need a sweep every year.",
    },
    {
      question: "How do I know my chimney needs a sweep?",
      answer:
        "Common signs are a smoky smell when the fireplace is not in use, smoke coming back into the room, or black, flaky deposits in the firebox. If it has been more than a year, it is due for an inspection either way.",
    },
    {
      question: "Do you inspect chimneys when someone buys or sells a house?",
      answer:
        "Yes. A home sale is when a more detailed Level 2 inspection is recommended. Call with the address and the closing date and we will book it.",
    },
    {
      question: "How often should air ducts be cleaned?",
      answer:
        "There is no fixed schedule. The EPA recommends cleaning when it is needed: after a renovation, when dust blows out of the vents, or when you move into a house with an unknown history. Pets and allergies are good reasons to do it sooner.",
    },
    {
      question: "Why does my dryer take so long to dry clothes?",
      answer:
        "The most common reason is a vent line clogged with lint. The dryer cannot push hot, damp air outside, so every load takes longer and the dryer runs hotter. Cleaning the line usually fixes it.",
    },
    {
      question: "Which areas do you cover?",
      answer:
        "Washington DC and the Maryland and Virginia suburbs, including Bethesda, Silver Spring, Rockville, Arlington, Alexandria, McLean and Fairfax. Call with your address and we will tell you when we can be there.",
    },
    {
      question: "Can you come today?",
      answer:
        "We book same-day appointments seven days a week. Call to check today's openings.",
    },
    {
      question: "Is the estimate free?",
      answer:
        "Yes. We tell you what the job needs and what it costs before any work starts, and the estimate is free.",
    },
    {
      question: "Are you licensed and insured?",
      answer: "Yes. DMV Chimney & Airduct is licensed and insured.",
    },
  ],
};
