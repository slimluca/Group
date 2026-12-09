export type CountryGuide = {
  slug: string;
  name: string;
  demonym: string;
  title: string;
  description: string;
  intro: string;
  hero: { src: string; alt: string };
  sections: { title: string; paragraphs: string[]; image?: { src: string; alt: string } }[];
  officialLinks: { label: string; href: string; detail: string }[];
  funPrompt: string;
};

export const internationalCountryGuides: CountryGuide[] = [
  {
    slug: "united-kingdom", name: "United Kingdom", demonym: "British",
    title: "Dog Ownership in the United Kingdom: Practical Guide",
    description: "Plan dog ownership in the UK with clear checks for housing, walking, transport, veterinary support, regional differences and pet travel.",
    intro: "A practical UK guide for owners and people planning a move, with reminders to check the rules for the right nation, council, home and route.",
    hero: { src: "/images/doghavengroup/international/dog-life-united-kingdom.webp", alt: "A small dog and owner walking beside a London canal in a leafy neighbourhood." },
    sections: [
      { title: "Choose a home and daily routine that fit", paragraphs: ["Before adopting or moving with a dog, check the tenancy agreement, building rules, outdoor access, noise expectations and nearby walking routes. Housing options and rules are not identical across England, Scotland, Wales and Northern Ireland, so confirm the current position for the exact nation and property. Get permission in writing where needed.", "Plan wet-weather exercise, safe off-lead opportunities where legally permitted, quiet recovery time and a local veterinary practice. A garden can help with toileting, but it does not replace walks, training or companionship."] },
      { title: "Transport, public spaces and local checks", paragraphs: ["Train, bus, ferry and urban transport policies depend on the operator and route. Check the actual service before buying a ticket, including replacement buses, assistance-dog provisions, carrier requirements, lead or muzzle conditions and any size limits. Councils may also issue local dog-control rules for parks and beaches.", "Make a simple local map: routine walking loop, dog-friendly stop, vet, emergency clinic and backup care. Keep identification and vaccination details easy to retrieve when travelling or changing address."] },
      { title: "Health, weather and budget planning", paragraphs: ["Build a budget from current local quotes for routine veterinary care, preventive products, food, grooming, training, boarding and insurance. Policies vary in exclusions, waiting periods and excesses, so read the schedule rather than relying on a headline price.", "Prepare for seasonal conditions: wet and muddy walks, warm spells, cold snaps, ticks and rural hazards can change the daily routine. Ask a veterinarian about prevention suited to the dog's age, health and locality."] },
      { title: "Moving across borders", paragraphs: ["The UK pet-travel pathway differs by destination: GOV.UK covers travel into Great Britain, and Northern Ireland has a separate official system. Outbound travel, transit and return checks also depend on route, origin and destination. Confirm documents, microchip and vaccination timing with the competent authority, veterinarian and transport operator before booking.", "Use Dog Haven's <a href='/global-travel/moving-abroad-with-a-dog'>relocation guide</a> and <a href='/global-travel/dog-passport-planner'>document planner</a> to coordinate questions and dates. Neither replaces current official approval."], image: { src: "/images/doghavengroup/international/dog-life-united-kingdom-travel.webp", alt: "A calm dog resting at its owner's feet on a British train beside a rain-speckled window." } }
    ],
    officialLinks: [
      { label: "GOV.UK: bring a pet to Great Britain", href: "https://www.gov.uk/bring-pet-to-great-britain", detail: "Official entry guidance for England, Scotland and Wales." },
      { label: "DAERA: pet travel to Northern Ireland", href: "https://www.daera-ni.gov.uk/articles/travelling-pets", detail: "Official guidance for the Northern Ireland pathway." },
      { label: "National Rail: travelling with animals", href: "https://www.nationalrail.co.uk/on-the-train/train-travel-with-pets/", detail: "Check current Great Britain rail carriage conditions." }
    ],
    funPrompt: "Make a weekend sniffari: pick a new local route, let the dog explore at its own pace, then note one quiet resting spot and one dog-welcoming stop for next time."
  },
  {
    slug: "australia", name: "Australia", demonym: "Australian",
    title: "Dog Ownership in Australia: Practical Guide",
    description: "A useful Australia dog guide for housing, council registration, climate, veterinary access, transport and official import or export planning.",
    intro: "Australia's size and state, territory and council differences make local preparation essential. Use this guide to build questions before checking current official rules.",
    hero: { src: "/images/doghavengroup/international/dog-life-australia.webp", alt: "An Australian Cattle Dog resting with its owner in shade beside a coastal walking path." },
    sections: [
      { title: "Plan for the actual state, territory and council", paragraphs: ["Dog registration, public-space access, leash rules and local services can be shaped by state, territory and council requirements. Check the council where the dog will live for registration, off-lead areas, restricted spaces, waste rules and any local permits. Do this before choosing a property or planning a public outing.", "For renters, confirm permission and building conditions in writing. Ask about outdoor access, fencing, flooring, noise, strata rules and emergency arrangements during heat or storms."] },
      { title: "Climate and distance are part of care", paragraphs: ["Heat management is a daily safety issue in many parts of Australia. Plan walks for cooler periods, provide shade and water, check pavement temperature and never leave a dog in a parked vehicle. Conditions can change quickly during heatwaves, bushfire smoke, storms or floods, so follow local emergency advice.", "In regional and remote areas, travel time to routine and emergency veterinary care may be substantial. Know the nearest clinic, after-hours contact and a safe transport plan before you need one."] },
      { title: "Build a realistic care budget", paragraphs: ["Compare local quotes for veterinary visits, vaccinations and prevention, food, grooming, training, boarding, registration and transport. Consider the cost of secure fencing, cooling, pet-friendly housing and longer journeys where relevant. The <a href='/lab/global-dog-cost-calculator'>Dog Haven cost planner</a> helps organise categories, but local providers determine real prices.", "Use an individual veterinary plan for parasite prevention, vaccination, diet and exercise. Breed, age, health and location all affect the right advice."] },
      { title: "Travel and biosecurity", paragraphs: ["Australia's official biosecurity pathway for importing a dog is detailed and depends on origin and eligibility. Start early with the Australian Government's current import conditions, then confirm every test, permit, treatment, document and arrival step before committing to a route.", "For export, check the destination government's requirements and the Australian export process. Airline acceptance, transit rules and return eligibility are separate checks. Dog Haven's <a href='/global-travel/document-planning'>document planning guide</a> helps you track the sequence."], image: { src: "/images/doghavengroup/international/dog-life-australia-travel.webp", alt: "An Australian Cattle Dog taking a water break at a shaded outdoor rest stop." } }
    ],
    officialLinks: [
      { label: "Australian Government: importing cats and dogs", href: "https://www.agriculture.gov.au/biosecurity-trade/cats-dogs", detail: "Official import conditions and country-specific requirements." },
      { label: "Australian Government: travelling with animals", href: "https://www.agriculture.gov.au/biosecurity-trade/export/controlled-goods/live-animals/companion", detail: "Official companion-animal export guidance." }
    ],
    funPrompt: "Try a shaded, water-first outing: choose a short local trail, check the forecast and council access rules, and finish before the warmest part of the day."
  },
  {
    slug: "canada", name: "Canada", demonym: "Canadian",
    title: "Dog Ownership in Canada: Practical Guide",
    description: "Canada dog ownership guidance on housing, local bylaws, winter and summer safety, veterinary access and cross-border travel.",
    intro: "Canada's climate, housing and services differ widely by province, territory and community. Plan for the neighbourhood and season your dog will actually experience.",
    hero: { src: "/images/doghavengroup/international/dog-life-canada.webp", alt: "A black Labrador and owner walking a Canadian lakeside trail near a cabin in autumn." },
    sections: [
      { title: "Check local rules and housing before arrival", paragraphs: ["Confirm the lease, condominium or strata rules, municipal licensing, leash requirements and local park access for the specific address. Requirements differ among provinces, territories and municipalities. Ask for written rental permission and check whether there are limits on number, size or type of dog.", "Map safe daily routes and identify an indoor alternative for severe weather. In rural areas, consider road access, wildlife, fencing and distance to veterinary care."] },
      { title: "Prepare for both cold and heat", paragraphs: ["Winter needs vary with coat, size, age, health, wind and exposure. Plan shorter outings when conditions call for them, dry paws and coat after walks, and ask a veterinarian about cold tolerance. Ice, road salt and reduced daylight also affect route choice and visibility.", "Summer heat, humidity, wildfire smoke and poor air quality may alter exercise plans. Check local alerts and move strenuous activity to cooler hours. A dog with breathing, heart or mobility concerns may need a tailored plan from its veterinarian."] },
      { title: "Budget for routine care and distance", paragraphs: ["Collect local estimates for veterinary care, emergency visits, food, grooming, licensing, training, boarding and transport. Costs and service availability can differ considerably between large centres and remote communities. Confirm emergency hours and travel time to a clinic.", "Use the <a href='/lab/global-dog-cost-calculator'>cost calculator</a> to build a household budget and reserve. It is a planning tool, not a national price list."] },
      { title: "International travel and return planning", paragraphs: ["For entry, export or travel through another country, check the destination and origin authorities, the carrier and any transit country. Requirements may depend on the dog's age, identification, vaccination history, origin and travel purpose. Confirm timing directly with official sources and a veterinarian.", "If your route involves the United States or Europe, start with Dog Haven's <a href='/global-travel/route-guides'>route guide hub</a> and verify the current official steps before booking."], image: { src: "/images/doghavengroup/international/dog-life-canada-winter.webp", alt: "A black Labrador drying off at home after a snowy walk in Canada." } }
    ],
    officialLinks: [
      { label: "Canadian Food Inspection Agency: travelling with pets", href: "https://inspection.canada.ca/en/travelling-pets-food-plants/travelling-pets", detail: "Official Canadian guidance for travelling with pets." },
      { label: "Government of Canada: pet travel", href: "https://www.canada.ca/en/services/health/food-safety/food-travel/bringing-food-canada/pets.html", detail: "Government overview of bringing pets into Canada." }
    ],
    funPrompt: "Make a seasonal dog list for your own postcode: one winter route, one indoor enrichment game, one summer shade stop and one nearby veterinary contact."
  },
  {
    slug: "germany", name: "Germany", demonym: "German",
    title: "Dog Ownership in Germany: Practical Guide",
    description: "Germany dog ownership guide for housing, registration and local rules, public transport, everyday routines and cross-border pet travel.",
    intro: "Germany combines local administration with EU-wide pet movement rules. Check requirements at the city, state, property and transport-operator level.",
    hero: { src: "/images/doghavengroup/international/dog-life-germany.webp", alt: "A Standard Schnauzer with its owner on a pedestrian street beside an outdoor café in Freiburg." },
    sections: [
      { title: "Settle the housing and local administration", paragraphs: ["Before moving in, ask the landlord and building manager about dog permission, shared spaces and written conditions. Local registration, dog tax and leash or public-space rules can vary by municipality and state. Contact the local authority for the current steps after an address is confirmed.", "Build a calm introduction to shared entrances, lifts, bicycles, public squares and busy walking routes. Identify green spaces where dogs are allowed and learn local lead requirements before practising off-lead skills."] },
      { title: "Plan transport and everyday access", paragraphs: ["Train and local transport conditions may vary by operator, ticket type, size and route. Check the carrier's current dog policy before travel and keep a lead, suitable carrier or muzzle available when required. Ask accommodation and cafés directly about access rather than relying on an old directory listing.", "A new neighbourhood routine works best with predictable walks, rest, enrichment and a veterinarian chosen before an urgent need appears."] },
      { title: "Health and responsible budgeting", paragraphs: ["Budget for food, veterinary care, prevention, grooming, training, registration or local dog tax, insurance if chosen, and holiday care. Quotes and obligations vary by place and policy. Read insurance exclusions, waiting periods and reimbursement terms before paying.", "Discuss vaccination, parasite prevention, diet and preventive care with a local veterinarian. For a dog arriving from abroad, bring health and identification records and ask the clinic how to establish care."] },
      { title: "EU movement and travel", paragraphs: ["For eligible non-commercial travel within the EU, the pet passport framework provides an important starting point, but identification, rabies vaccination, timing and route details still matter. Travel from a non-EU country can follow different conditions. Check the current EU and German authority guidance for the exact origin and journey.", "Plan the return trip and transit countries at the same time. Keep a document folder and a calendar for veterinary steps. Use the <a href='/global-travel/dog-passport-planner'>Dog Haven passport planner</a> as an organiser only."] }
    ],
    officialLinks: [
      { label: "European Commission: travelling with pets", href: "https://europa.eu/youreurope/citizens/travel/carry/animal-plant/index_en.htm", detail: "Official EU overview of pet movement within and into the EU." },
      { label: "German Federal Ministry of Food and Agriculture", href: "https://www.bmel.de/EN/topics/animals/pets-and-zoo-animals/pets-and-zoo-animals_node.html", detail: "Federal information on animal health and movement." }
    ],
    funPrompt: "Plan a dog-friendly neighbourhood loop with a quiet square, a shaded rest point and a route home that avoids the busiest streets."
  },
  {
    slug: "france", name: "France", demonym: "French",
    title: "Dog Ownership in France: Practical Guide",
    description: "A France dog ownership guide for housing, local access, transport, seasonal care, costs and official pet travel checks.",
    intro: "France offers varied urban, rural and coastal routines. Dog access and travel conditions depend on the exact home, local authority, destination and operator.",
    hero: { src: "/images/doghavengroup/international/dog-life-france.webp", alt: "A dog and owner walking along a quiet tree-lined street in Lyon, France." },
    sections: [
      { title: "Choose a suitable home and location", paragraphs: ["Confirm tenancy terms and building requirements before signing. Check nearby walking routes, local restrictions, shade, transport links and veterinary access. A city centre, village, mountain area and coastal community can create very different daily needs.", "When settling in, identify a regular veterinary practice and an emergency option. Keep proof of identification, vaccination and ownership details ready for travel and care."] },
      { title: "Public spaces and transport", paragraphs: ["Access to parks, beaches, shops, accommodation and transport can depend on local rules, seasonal restrictions and operator conditions. Ask the relevant town hall, property or service provider before travelling. Check the dog's size and carrier needs when booking trains or other transport.", "Keep a lead and waste bags available, respect posted rules and plan for heat and crowded places. A flexible route helps a dog rest and recover."] },
      { title: "Care, climate and costs", paragraphs: ["Use current local quotes for food, routine and emergency veterinary care, grooming, training, boarding, insurance and travel. Coastal heat, mountain cold and urban pavement all need different seasonal routines. Ask a veterinarian to adapt care to the dog's age, health and activity.", "Budget for the whole year, including prevention and a reserve for unexpected care. Dog Haven's <a href='/lab/global-dog-cost-calculator'>cost planner</a> offers categories rather than official price data."] },
      { title: "Travel inside Europe or from abroad", paragraphs: ["For eligible EU pet movement, confirm identification, rabies vaccination, pet passport and route conditions. Entry from outside the EU may require additional procedures and timing. Requirements can depend on the country of origin and transit route.", "Check current instructions with the relevant official authority, veterinarian and carrier before booking. The <a href='/global-travel/document-planning'>document planning guide</a> helps keep dates organised."], image: { src: "/images/doghavengroup/international/dog-life-france-home.webp", alt: "A dog settling on a Lyon apartment terrace while its owner prepares a new-home routine." } }
    ],
    officialLinks: [
      { label: "European Commission: travelling with pets", href: "https://europa.eu/youreurope/citizens/travel/carry/animal-plant/index_en.htm", detail: "Official EU pet travel guidance." },
      { label: "France Diplomatie: travelling with pets", href: "https://www.diplomatie.gouv.fr/en/coming-to-france/bringing-your-pet-to-france/", detail: "French government entry information for pets." }
    ],
    funPrompt: "Create a relaxed day plan around a quiet morning walk, a shaded midday rest and a short evening outing that suits your dog's pace."
  }
];
