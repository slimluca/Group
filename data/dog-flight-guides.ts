import { dogRouteGuides } from "./dog-route-guides";
import { dogFlightPreparation } from "./dog-flight-preparation";

const iata = { label: "IATA traveller’s pet guidance", url: "https://www.iata.org/pets/" };
const usda = { label: "USDA APHIS pet travel and endorsement FAQ", url: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/frequently-asked-questions-about-traveling-your-pet" };
const britain = { label: "GOV.UK pet travel documentation", url: "https://www.gov.uk/bring-pet-to-great-britain/which-pet-travel-document" };

type DogFlightGuide = {
  slug: string;
  title: string;
  description: string;
  alt: string;
  detailAlt?: string;
  sections: string[][];
  checklist?: string[];
  sources: { label: string; url: string }[];
};

export const dogFlightGuides: DogFlightGuide[] = [
  ...dogFlightPreparation,
  ...dogRouteGuides,
  {
    slug: "airline-dog-crate-size-calculator",
    title: "Airline Dog Crate Size Calculator",
    description: "Measure your dog and calculate the minimum internal dimensions of a flight kennel. Compare your result with the airline’s crate rules before buying.",
    alt: "Golden retriever standing beside a rigid travel kennel while its owner holds a measuring tape",
    sections: [
      ["Measure the dog before shopping for a kennel", "Measure on a level floor while your dog stands naturally. Take body length from the nose to the base of the tail and elbow height from the floor to the elbow. Measure across the widest part of the body and from the floor to the highest point of the head or ears. Repeat any measurement that changes when your dog shifts position."],
      ["Compare usable space with the seller’s specifications", "Ask the seller for internal dimensions and where they were measured. Rounded corners, sloping walls and door fittings can reduce usable space. Then check the exterior dimensions and loaded weight against the carrier’s limits for every flight segment. A dog must be able to stand normally, sit upright, turn around and lie in a natural position."],
      ["Check the kennel and route as a pair", "Send the operating carrier the kennel model, exterior dimensions, loaded weight, breed and flight numbers. Ask whether they require particular fasteners, ventilation, bowls or door construction. For short-nosed dogs, check breed eligibility and discuss the individual dog’s travel suitability with a vet before committing to a flight."],
    ],
    sources: [iata],
  },
  {
    slug: "international-dog-flight-cost-calculator",
    title: "International Dog Flight Cost Calculator",
    description: "Build a door-to-door dog travel budget and compare airline, cargo and relocation quotes using the same cost categories.",
    alt: "Black spaniel beside a table where its owner reviews a travel budget and quotes",
    sections: [
      ["Compare the same service from departure to collection", "Start with the ticketed route and pet transport mode. A pet fee may cover carriage alone, while an agent quote can include pickup, the crate, documentation support and delivery. Ask where responsibility starts and ends. Verify whether the price covers the transfer airport, customs or inspection appointment, and handling after landing."],
      ["Ask for a written, itemised estimate", "Give each provider the same departure and arrival airports, earliest travel date, breed, dog weight and external crate dimensions. Ask which charges are estimates, what makes the quote expire, whether local taxes are included and what happens if the airline changes the routing. Convert every quote to one currency before entering it below."],
      ["Build a reserve from plausible changes", "Price a second certificate appointment, an extra night of pet-friendly accommodation and a larger kennel if one might be required. Use the items that could apply on your route to choose a reserve. Keep one column in your own notes for already paid amounts so a deposit is counted only once in the total."],
    ],
    sources: [iata],
  },
  {
    slug: "flying-with-a-dog-in-cabin",
    title: "Flying With a Dog in Cabin",
    description: "Check under-seat carrier fit, operating-airline approval, pet reservations and connection rules before booking an in-cabin dog flight.",
    alt: "Small white dog sitting beside a soft-sided travel carrier at home",
    sections: [
      ["Check the aircraft and seat before you buy", "Find the operating airline for every segment. Ask for the carrier measurements for your aircraft and seat type, any combined weight limit, and whether a pet place is available. Under-seat space varies and some seats lack usable storage. Ask how a change of aircraft or seat affects your booking."],
      ["Check actual fit at home", "Measure the carrier with its padding and fittings in place. Ask your dog to enter voluntarily and observe whether it can change position comfortably when the carrier is closed. Weigh both together if the carrier applies a combined limit. If the space is tight even at home, look at another route or transport option before paying."],
      ["Plan the time between home and arrival", "Find the check-in desk and pet relief locations before departure. Add walking time through the terminal and ask how security screening works. For a connection, check whether you change terminals, leave the secure area or clear border controls. Save the airline confirmation and carry route-specific documents in a folder you can reach quickly."],
    ],
    sources: [iata],
  },
  {
    slug: "pet-cargo-vs-checked-baggage",
    title: "Pet Cargo vs Checked Baggage",
    description: "Compare booking, drop-off, transfers and collection when choosing between accompanied hold transport and manifest cargo for a dog.",
    alt: "Rigid pet travel kennel secured on a trolley in a bright cargo reception area",
    sections: [
      ["Check who handles the reservation", "With accompanied hold transport, where available, the pet arrangement is linked to a passenger’s journey. Manifest cargo is booked through a cargo channel or an agent and can involve separate paperwork and a separate handover location. Start with the carrier and route: some itineraries offer only one of these services."],
      ["Draw the handover sequence", "Write down where your dog is accepted, which carrier is responsible between flights, who handles a long connection and where you collect after landing. Ask whether the collection desk or cargo building is open at the scheduled arrival time and who can collect if you are delayed. Put the answers and out-of-hours phone numbers in your trip notes."],
      ["Plan for a flight change", "Ask how the transport provider handles a schedule disruption, transfer delay or temperature embargo. Find out whether the dog can stay where it is, who will provide care and when you must make a new reservation. Compare the written answers alongside price, total journey duration and your vet’s assessment of suitability."],
    ],
    sources: [iata],
  },
  {
    slug: "dog-travel-health-certificate",
    title: "Dog Travel Health Certificate Guide",
    description: "Find the right pet health certificate, confirm signature and endorsement requirements, and build a document timeline for an international dog journey.",
    alt: "Veterinarian using a handheld microchip scanner during a dog consultation",
    sections: [
      ["Identify the certificate for your exact route", "Write down origin, transit and destination countries and whether the trip is a personal move or otherwise classified by the importing authority. Check the destination’s current instructions and give them to your vet. A certificate name can sound familiar while the acceptable form, signature and accompanying records vary by route."],
      ["Work backwards from the correct deadline", "Ask when the examination, signature and any official endorsement must occur. Confirm whether the deadline is relative to departure, entry or another event. Allow time for any required tests and for paperwork to be returned after endorsement. In the US, APHIS explains when a USDA-accredited vet and official endorsement are needed."],
      ["Check the complete document packet", "Compare the microchip number on the applicable records and confirm that names and travel dates agree. Ask the issuing vet how corrections should be handled and the destination authority whether it accepts electronic documents. Recheck the date window with the vet if your flight moves. Keep the official copies accessible for check-in and arrival."],
    ],
    sources: [usda, britain],
  },
  {
    slug: "first-48-hours-after-moving-abroad-with-a-dog",
    title: "Moving Abroad With a Dog: The First 48 Hours",
    description: "Plan airport collection, the first night and a calm routine after arriving abroad with your dog. Includes a practical handover and accommodation checklist.",
    alt: "Black-and-tan dog resting beside a familiar mat and water bowl in a new apartment",
    sections: [
      ["Set up collection before you fly", "Save the collection address and opening hours, and ask the handler which ID and paperwork they expect. Arrange a vehicle that can carry the kennel and send the driver the exact pickup point. Keep a secure lead and harness accessible. Choose an enclosed, permitted place before opening the kennel."],
      ["Make the first night predictable", "Check the accommodation for unsecured doors, windows and fences before giving your dog free access. Set out water and familiar bedding in a quiet area, then keep the first outings short and controlled. If you are meeting relatives or other animals, allow your dog to rest before introducing extra activity."],
      ["Save the details you’ll need the next morning", "Find a local veterinary practice and an out-of-hours contact. Store your arrival records and make a short list of any destination follow-ups, such as local registration or updating microchip contact information where applicable. Note the nearest reliable walking spot and who can help if your work or housing schedule changes."],
    ],
    sources: [iata],
  },
];
