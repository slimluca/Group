import type { GlobalGuide } from "./global-guides";

const cityImages = "/images/doghavengroup/cities";
const rail = { href: "/global-travel/taking-a-dog-on-trains-in-europe", label: "Compare European train pet policies" };
const rental = { href: "/guides/renting-with-a-dog-viewing-checklist", label: "Use the dog-friendly rental viewing checklist" };
const arrive = { href: "/global-travel/first-48-hours-after-moving-abroad-with-a-dog", label: "Plan the first 48 hours after arriving" };
const routes = { href: "/global-travel/route-guides", label: "Check international requirements for your route" };

export const dogCityTravelGuides: GlobalGuide[] = [
  {
    slug: "paris",
    title: "Paris With a Dog: Metro, Parks and Daily Walks",
    description: "Plan a dog-friendly stay in Paris with local guidance for the Métro and RER, signed dog areas and an easy first walk from your accommodation.",
    eyebrow: "Paris, France",
    hero: { src: `${cityImages}/paris-dog-travel.webp`, alt: "Poodle walking with its owner on a Paris-style neighbourhood pavement" },
    detail: { src: `${cityImages}/paris-dog-travel-detail.webp`, alt: "Street approach to a Paris-style underground station entrance" },
    intro: [
      "Choose a base with a quiet first walking route close by. It makes the first evening and early-morning breaks easier, especially after a ferry crossing, motorway drive or connecting flight.",
      "Use Ville de Paris guidance to check public-space rules. Use the railway or transit operator’s policy for the specific service you will take, including any connection beyond the Métro.",
    ],
    sections: [
      { title: "Check the Métro, RER and onward rail separately", body: ["Paris distinguishes small pets travelling in an enclosed carrier from larger dogs. Check the applicable rules for leads, muzzles and tickets before taking your dog on Métro, RER or Transilien services. If your itinerary uses a bus or tram, verify that mode separately."] },
      { title: "Use designated dog areas and check the entrance", body: ["The city publishes information on public leads and on dedicated dog areas, including an area on Quai de Jemmapes. Parks and gardens can have site-specific conditions. Check the sign at the entrance and choose a quieter walking route if the dog area is busy."] },
      { title: "Plan an easy first outing", body: ["Choose an accommodation-to-park route with a wide pavement and an alternative if you meet a crowd. Treat the first Métro trip as a short practice run if your dog is comfortable. Before booking a long outing, verify lifts or stair access, your return route and the accommodation’s pet policy for resting between trips."] },
    ],
    checklist: ["Check every public transport mode in the journey.", "Save a designated dog area near your accommodation.", "Pick a short first walk and a fallback.", "Verify the property’s pet rules in writing."],
    related: [{ href: "/global-travel/taking-a-dog-to-france-from-uk", label: "Taking a dog to France from Great Britain" }, rail, rental],
    sources: [{ label: "Ville de Paris dog rules and designated areas", url: "https://www.paris.fr/pages/les-chiens-a-paris-33527" }, { label: "SNCF pet travel guidance", url: "https://www.sncf-voyageurs.com/en/travel-with-us/plan-your-trip/travel-with-your-pet/" }],
  },
  {
    slug: "berlin",
    title: "Berlin With a Dog: Public Transport, Leads and Dog Areas",
    description: "Check Berlin dog tickets, carrier and muzzle rules, and find a signed dog exercise area before planning a day out on the U-Bahn or S-Bahn.",
    eyebrow: "Berlin, Germany",
    hero: { src: `${cityImages}/berlin-dog-travel.webp`, alt: "Black dog and owner walking beside a Berlin-style canal path" },
    detail: { src: `${cityImages}/berlin-dog-travel-detail.webp`, alt: "Dog lead and basket muzzle on a bench near a canal" },
    intro: [
      "Berlin’s transport network can make a dog-friendly day easier if your dog is comfortable with short station waits and shared space. Pick a simple trip with a quiet return route before trying a long, multi-leg outing.",
      "Check the rules of the exact service as well as the city’s public-space guidance. A railway journey outside Berlin may come with a different fare and carrier policy from the local network.",
    ],
    sections: [
      { title: "Confirm carrier, muzzle and dog ticket requirements", body: ["Berlin’s official transport guidance distinguishes a small dog that can travel in an appropriate container from a dog travelling outside one. Check when a short lead, suitable muzzle or ticket is required, and which ticket type applies to your journey. For a long-distance transfer, use the operator’s own rules."] },
      { title: "Identify a marked exercise area", body: ["Berlin’s city guidance describes lead requirements in parks and near canals, with designated exercise areas as exceptions. Save the location of a marked area and read the signs. Choose a quieter pavement or another walk if the space is crowded or your dog prefers to avoid unfamiliar dogs."] },
      { title: "Plan a short return option", body: ["Start with a nearby outing that has a walkable route back or only one straightforward train. Plan how you will manage narrow platforms and service changes with the dog and luggage. Have a second way to get back to your accommodation if a bus replacement or lift closure makes the normal route difficult."] },
    ],
    checklist: ["Check the ticket and equipment for the exact service.", "Locate a signed dog exercise area.", "Save a quiet walk and return route.", "Check the accommodation’s pet rules before arriving."],
    related: [{ href: "/global-travel/bringing-a-dog-to-germany-from-usa", label: "Bringing a dog to Germany from the USA" }, rail, arrive],
    sources: [{ label: "Berlin dogs on public transport", url: "https://www.berlin.de/en/public-transportation/6259428-2913840-dogs-on-public-transport-costs-and-condi.en.html" }, { label: "Berlin public-space rules for dogs", url: "https://www.berlin.de/en/tourism/travel-information/2154324-2862820-dogs-in-berlin.en.html" }],
  },
  {
    slug: "amsterdam",
    title: "Amsterdam With a Dog: Trams, Trains and Off-Lead Areas",
    description: "Check Amsterdam’s municipal dog map, GVB conditions and NS dog tickets before planning canal walks and public transport with your dog.",
    eyebrow: "Amsterdam, Netherlands",
    hero: { src: `${cityImages}/amsterdam-dog-travel.webp`, alt: "Small spaniel with its owner beside bicycles and a canal in an Amsterdam-style street" },
    detail: { src: `${cityImages}/amsterdam-dog-travel-detail.webp`, alt: "Small travel carrier and folded route map on a railway station bench" },
    intro: [
      "A clear plan for Amsterdam starts with the first walk from your door. Find a quiet pavement and a green area that you can reach without navigating a long stretch of cycle traffic.",
      "Use the municipal map for public-space rules and check each transport operator separately. A GVB city trip and an NS train journey can have different pet booking arrangements.",
    ],
    sections: [
      { title: "Read the municipal off-lead map", body: ["Amsterdam’s map distinguishes designated off-lead areas from places that prohibit dogs and areas with specific restrictions. Check the colour and local signage before using a park, and pick up after your dog even within an off-lead area. A green space close to your stay is more useful if you can reach it comfortably and regularly."] },
      { title: "Check the operator for each ride", body: ["Look at the GVB travel conditions for the actual tram, metro, bus or ferry you plan to use. For NS rail, consult the Day Ticket Dog terms and see whether an exception applies to a small pet in the form permitted by the operator. Keep the dog clear of passenger seats and doorways."] },
      { title: "Navigate narrow paths and shared streets", body: ["Walk the first route during a quieter time and note where bicycle lanes and pedestrian paths change direction. Keep the dog close by busy junctions, bridges and loading areas. Choose a shorter outing if the dog is tired, or use your planned quiet location instead of trying to fit in another crossing."] },
    ],
    checklist: ["Save the city dog map for your area.", "Confirm GVB and NS policies separately.", "Know which pavements are shared with bicycles.", "Keep a quieter alternative close to your stay."],
    related: [rail, rental, routes],
    sources: [{ label: "City of Amsterdam dog-walking rules and map", url: "https://www.amsterdam.nl/en/leisure/rules-about-dogs/" }, { label: "GVB travel conditions", url: "https://www.gvb.nl/en/en/travel-information/travelrules-and-conditions" }, { label: "NS Day Ticket Dog", url: "https://www.ns.nl/en/tickets/day-ticket-dog" }],
  },
  {
    slug: "toronto",
    title: "Toronto With a Dog: TTC Rules and Off-Leash Parks",
    description: "Plan Toronto outings using TTC’s off-peak pet rules, designated dog areas and quieter walking choices for the waterfront or your neighbourhood.",
    eyebrow: "Toronto, Canada",
    hero: { src: `${cityImages}/toronto-dog-travel.webp`, alt: "Owner walking a golden retriever along an urban waterfront beside Lake Ontario" },
    detail: { src: `${cityImages}/toronto-dog-travel-detail.webp`, alt: "Orange dog lead and walking boots on a cleared snowy pavement by a park" },
    intro: [
      "Toronto trips with a dog work best when you can choose both the time and the route. Begin with a neighbourhood loop close to your stay and save a longer outing for a day when you can avoid commuter traffic.",
      "The TTC by-law sets conditions for ordinary pets, with a separate provision for guide dogs and service animals. Check the exact operator for any segment that uses different transit.",
    ],
    sections: [
      { title: "Time the ride around TTC’s pet rules", body: ["The TTC by-law restricts ordinary pets during peak hours. Outside those periods, check the conditions for a dog under control on a lead or in an appropriate container. Confirm the current definition of peak hours before planning a weekday trip, including the return leg."] },
      { title: "Find an actual designated off-leash area", body: ["The city requires dogs to be leashed in parks and beaches outside designated off-leash areas. Use the local rules and entrances rather than assuming an entire waterfront or park is off leash. Check fencing, nearby busy paths and signs at the boundaries before releasing an eligible dog."] },
      { title: "Prepare both a winter and summer route", body: ["On cold or icy days, choose a dependable cleared path and allow time to return before conditions worsen. During warmer weather, choose shade and quieter times, particularly on exposed waterfront routes. Know where you can take a short break and how you can get back without taking the dog on a peak-hour transit ride."] },
    ],
    checklist: ["Check both TTC ride times and the dog’s equipment.", "Find a signed off-leash area if you need one.", "Choose alternatives for icy or hot conditions.", "Keep the return journey within the applicable pet hours."],
    related: [{ href: "/global-travel/bringing-a-dog-to-canada-from-usa", label: "Bringing a dog to Canada from the USA" }, { href: "/global-travel/bringing-a-dog-to-usa-from-canada", label: "Check the US return journey" }, arrive],
    sources: [{ label: "TTC By-law No. 1", url: "https://www.ttc.ca/en/by-law-no-1" }, { label: "City of Toronto off-leash rules", url: "https://www.toronto.ca/city-government/by-laws-municipal-code/bylaw-enforcement/dogs-off-leash/" }],
  },
  {
    slug: "sydney",
    title: "Sydney With a Dog: Ferries, Public Transport and Parks",
    description: "Check Sydney ferry and public transport rules for pets, find signed off-leash areas and plan an outing your dog can comfortably handle.",
    eyebrow: "Sydney, Australia",
    hero: { src: `${cityImages}/sydney-dog-travel.webp`, alt: "Brown kelpie and owner walking on a paved Sydney-style harbour path" },
    detail: { src: `${cityImages}/sydney-dog-travel-detail.webp`, alt: "Closed pet carrier beside its owner near a harbour ferry waiting area" },
    intro: [
      "Plan around the actual ferry or bus you expect to use. Eligibility, equipment and available room can affect a trip, so keep a walkable return or another way back in your plan.",
      "Check the City of Sydney’s own park information for inner-city outings. Greater Sydney spans other councils, whose rules can differ at beaches, reserves and foreshore areas.",
    ],
    sections: [
      { title: "Check whether the transport mode accepts pets", body: ["Transport for NSW guidance says confined pets may be allowed on certain modes, including ferries, buses and light rail. Review the current conditions and staff discretion for the exact trip. Check train and metro rules separately and use the separate assistance-animal guidance where applicable."] },
      { title: "Verify the park and its boundaries", body: ["The City of Sydney lists Observatory Park in Millers Point as having an off-leash provision. Check the location’s current signs, any limits and the approach route. For a different council, use that council’s own park or beach map. Keep an alternative outing at hand if the dog area is not a good fit."] },
      { title: "Decide how you would get back on a busy day", body: ["For a harbour trip, plan around heat, queueing and the size of the carrier you can comfortably manage. Check how steep the approach is and where your dog can rest. Confirm an alternative ground transport provider will take the dog before relying on that arrangement."] },
    ],
    checklist: ["Check the applicable mode and pet conditions.", "Confirm any carrier fits your dog and route.", "Read council rules and on-site signs.", "Plan a quieter or walkable fallback."],
    related: [{ href: "/global-travel/moving-to-australia-with-a-dog", label: "Moving internationally to Australia with a dog" }, { href: "/world-atlas/dog-friendly-cities/melbourne", label: "Read the Melbourne city guide" }, arrive],
    sources: [{ label: "Transport for NSW travelling with pets", url: "https://transportnsw.info/travel-info/using-public-transport/travelling-with-animals-pets" }, { label: "City of Sydney Observatory Park", url: "https://www.cityofsydney.nsw.gov.au/parks/observatory-park" }],
  },
  {
    slug: "tokyo",
    title: "Tokyo With a Dog: Trains, Carriers and Dog Runs",
    description: "Check JR East and Tokyo Metro pet rules separately, plan a carrier-friendly route and confirm registration before relying on a Tokyo dog run.",
    eyebrow: "Tokyo, Japan",
    hero: { src: `${cityImages}/tokyo-dog-travel.webp`, alt: "Small Shiba Inu and owner on a quiet Tokyo-style residential side street" },
    detail: { src: `${cityImages}/tokyo-dog-travel-detail.webp`, alt: "Enclosed dog travel carrier beside a traveller in a station concourse" },
    intro: [
      "Map the operators you will use before travelling between a hotel, station and park. A journey that appears to be one train trip can combine services with different pet rules.",
      "If you cannot meet an operator’s carrier conditions, choose a workable alternative before booking accommodation. Ask a ground transport provider what pet arrangement it can confirm.",
    ],
    sections: [
      { title: "Compare JR East and Tokyo Metro carrier requirements", body: ["JR East publishes conditions for small animals in a dedicated case, including limits for total dimensions and combined weight, plus a hand-luggage ticket process. Tokyo Metro’s guidance describes its own requirements. Measure the actual carrier and compare it with each operator’s current rules, including any transfer to another company."] },
      { title: "Check dog-run registration before relying on it", body: ["Yoyogi Park’s official facilities page describes dog-run registration and conditions. Check exactly which proof and registration the facility accepts, particularly as a visitor arriving from abroad. If you cannot meet the requirements, choose a suitable on-lead outing where permitted."] },
      { title: "Choose a simple first outing", body: ["Find a quieter station entrance with a workable lift route if you will be carrying a dog and luggage together. Keep the first outing short and know when your accommodation will be available for a break. Verify whether the property allows pets to stay without an owner if you plan to go elsewhere later."] },
    ],
    checklist: ["Measure and weigh the planned carrier.", "Check every operator and ticket requirement.", "Confirm the dog run’s current registration rules.", "Save an on-lead fallback near the accommodation."],
    related: [routes, arrive, rental],
    sources: [{ label: "JR East pet travel FAQ in Japanese", url: "https://jreastfaq.jreast.co.jp/faq/show/1086?site_domain=default" }, { label: "Tokyo Metro pet carriage FAQ", url: "https://ssl.tokyometro.jp/support/faq_answer?faqno=OpenFAQ-001238&lang=en" }, { label: "Tokyo Parks Association Yoyogi Park facilities", url: "https://www.tokyo-park.or.jp/park/yoyogi/facility/index.html" }],
  },
];
