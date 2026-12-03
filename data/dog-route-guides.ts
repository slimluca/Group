import { dogCrossBorderGuides } from "./dog-cross-border-guides";

const britainEntry = { label: "GOV.UK entry requirements for pet dogs", url: "https://www.gov.uk/bring-pet-to-great-britain" };
const britainRoutes = { label: "GOV.UK approved routes and companies", url: "https://www.gov.uk/bring-pet-to-great-britain/travel-routes-pets" };

export const dogRouteGuides = [
  ...dogCrossBorderGuides,
  {
    slug: "taking-a-dog-to-france-from-uk",
    title: "Taking a Dog to France From the UK",
    description: "Plan a dog’s journey from Great Britain to France. Check the animal health certificate, compare Channel crossings and prepare for the return.",
    alt: "Border terrier with its owner beside a vehicle near a cross-Channel ferry",
    detailAlt: "Travel document wallets and a dog lead in a parked vehicle at a ferry terminal",
    sections: [
      ["Choose the documents for the country you start in", "Start by identifying whether the journey begins in England, Scotland, Wales or Northern Ireland. The steps here cover departures from Great Britain. Check GOV.UK’s current advice on accepted documents, including whether an animal health certificate is needed, and show any existing pet passport to an official vet before relying on it. The French customs guidance is a separate check for entry into France."],
      ["Work backwards from entry into France", "Tell the vet the departure date, the date you expect to enter France and whether you will continue through other countries. Ask them to confirm the microchip and rabies vaccination history and the correct certificate appointment window. GOV.UK gives a 10-day entry validity window for a Great Britain-issued animal health certificate. Write down the issue date and the expected entry date, including a backup crossing if your first one is cancelled."],
      ["Compare the Channel crossings and pet check-in", "Compare the ferry or shuttle using your actual date, vehicle and passenger arrangements. Ask whether the dog must be added to the booking in advance, where pet documents are checked and how early you must arrive. For a ferry, check whether the sailing has a pet cabin, kennel or vehicle arrangement. Confirm the route you intend to use in both directions."],
      ["Book the return paperwork and treatment before you leave", "Allow time in France for any veterinary appointment required for re-entry into Great Britain. Check GOV.UK’s current instructions on tapeworm treatment and timing and confirm the route is approved for your return. Keep the veterinary record and booking confirmation together. If the crossing moves to another day, recheck the treatment and document windows against the new arrival time."],
    ],
    checklist: ["Confirm your starting jurisdiction and accepted document.", "Book the official vet within the certificate window.", "Reserve the dog and confirm pet check-in on both crossings.", "Plan any return treatment appointment before travelling."],
    sources: [
      { label: "GOV.UK animal health certificate guidance", url: "https://www.gov.uk/taking-your-pet-abroad/getting-an-animal-health-certificate" },
      { label: "French Customs guidance for travelling with a dog", url: "https://www.douane.gouv.fr/en/demarche/you-are-traveling-dog-cat-or-ferret" },
      britainEntry,
      britainRoutes,
    ],
  },
  {
    slug: "taking-a-dog-from-south-africa-to-uk",
    title: "Taking a Dog From South Africa to the UK",
    description: "Plan a dog’s move from South Africa to Great Britain, including UK entry checks, approved transport, cargo quotes and airport collection.",
    alt: "Rhodesian ridgeback beside its owner and luggage outside an airport terminal",
    detailAlt: "Travel bedding and a rigid kennel in an animal cargo reception area",
    sections: [
      ["Check Great Britain’s rules for the dog’s exact journey", "Use the Great Britain pet entry checklist and confirm how the origin country and any transit route affect the documents. This guide covers arrival in England, Scotland or Wales. Check the rules separately if the destination is Northern Ireland. Ask the vet which microchip, rabies, treatment and certificate records the current journey needs and when to start each step."],
      ["Get a complete flight and cargo quote", "Ask for a quote from your actual departure airport, such as Cape Town or Johannesburg, to the arrival facility on an approved route. Provide the dog’s breed and weight, crate dimensions and travel date. Request each charge separately, including local pickup, the flight, any transit handling, clearance, destination fees and delivery. Confirm who books each leg and handles a change of aircraft."],
      ["Coordinate the export and import paperwork", "Ask the South African veterinary team or competent export authority about issue and endorsement of the required documentation. Give them the planned routing and sequence of veterinary appointments, and ask who checks the microchip number and carries the originals. Compare the certificate dates with the carrier’s handover deadline and the expected arrival time in Great Britain."],
      ["Set up collection before departure", "Ask the arrival handler for the exact cargo or reception facility, opening hours, ID requirements and expected release procedure. Arrange a vehicle that fits your dog’s kennel and save an alternative collector’s number in case you are delayed. Recheck whether the current rules for a personal pet movement cover the dates on which the owner and dog travel."],
    ],
    checklist: ["Record departure, transit and approved arrival points.", "Get the quote and both handlers’ details in writing.", "Compare the vet and cargo deadlines on one calendar.", "Confirm collection and onward transport."],
    sources: [britainEntry, britainRoutes],
  },
  {
    slug: "bringing-a-dog-to-italy-from-usa",
    title: "Bringing a Dog to Italy From the USA",
    description: "Plan travel from the United States to Italy with a dog, from the USDA-accredited vet and APHIS endorsement to the first EU entry point.",
    alt: "Traveller with a black-and-white dog and a suitcase on an Italian pedestrian street",
    detailAlt: "Veterinarian reviewing travel paperwork with a dog owner at a consultation",
    sections: [
      ["Check the movement category with USDA APHIS", "Open the USDA APHIS Italy page before booking the vet. The itinerary and the relationship between the owner’s travel dates and the dog’s travel dates can affect which documentation applies. Share the first European airport, onward Italian destination and any separate handler’s itinerary with your vet so you can plan for the correct movement category."],
      ["Confirm vaccination history and book the accredited vet", "Ask the practice to check the microchip and rabies records and confirm how they relate to the requirements for this route. Ask who will issue the EU health certificate, how it will be sent for USDA endorsement and what format each authority accepts. Keep time available for the endorsed certificate to be returned before handover."],
      ["Check where the dog first enters the EU", "If your journey goes via another European airport, ask the relevant authority where the dog’s entry checks take place and where it can be presented. Ask both operating carriers who is responsible for the transfer. For a separate cargo arrival, confirm the reception building and whether the person meeting the dog needs a written authorisation."],
      ["Plan the onward journey and possible return", "Reserve ground transport or check the pet rules of your onward operator. If America is also the return destination, review current CDC dog entry guidance before leaving so you know which travel history and records to keep. Check the rules again if the return route includes any additional countries."],
    ],
    checklist: ["Confirm the APHIS certificate category.", "Schedule the accredited vet and USDA endorsement.", "Identify the first EU entry point and transfer arrangements.", "Plan onward travel in Italy and check US re-entry if applicable."],
    sources: [
      { label: "USDA APHIS pet travel from the United States to Italy", url: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-italy" },
      { label: "CDC guidance for bringing a dog into the United States", url: "https://www.cdc.gov/importation/dogs/index.html" },
    ],
  },
];
