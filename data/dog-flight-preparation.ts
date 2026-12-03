import { dogDepartureGuides } from "./dog-departure-guides";

const iata = { label: "IATA traveller’s pet guidance", url: "https://www.iata.org/pets/" };
const gbRoutes = { label: "GOV.UK approved pet travel routes", url: "https://www.gov.uk/bring-pet-to-great-britain/travel-routes-pets" };
const eu = { label: "European Commission pet movement guidance", url: "https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travelling-pet-within-eu_en" };

export const dogFlightPreparation = [
  ...dogDepartureGuides,
  {
    slug: "crate-training-dog-for-flight",
    title: "How to Crate Train a Dog for a Flight",
    description: "Build a gradual practice routine using the actual travel kennel, from voluntary entry to calm time with the door closed.",
    alt: "Dog approaching an open rigid kennel in a sunlit home hallway",
    detailAlt: "Hand placing washable bedding next to the door of a travel kennel",
    sections: [
      ["Give the kennel a familiar place at home", "Set up the actual travel kennel on a stable floor in a quiet area where your dog already relaxes. Secure the door open so it cannot swing into the dog. Let the dog approach, sniff, enter and leave freely. End the session while it is still easy for the dog to disengage."],
      ["Change one thing at a time", "Once your dog chooses to settle inside, briefly move the door and open it again. Work up to closing it for a short interval, then gradually introduce distance or duration in separate sessions. If the dog starts avoiding the kennel, return to a stage it was comfortable with. Plan several short opportunities over time and discuss persistent distress with a vet or qualified behaviour professional."],
      ["Rehearse the departure sequence", "Practise preparing the kennel and attaching its approved accessories so you can do it without rushing on collection day. Check that the bedding leaves enough usable height. When the carrier has confirmed its requirements, ask what can stay in the kennel and what should travel in your own bags."],
    ],
    checklist: ["Set up the actual travel kennel.", "Practise voluntary entry with the door secured open.", "Work up to short, calm periods with the door closed.", "Compare the final setup with the airline’s instructions."],
    sources: [iata],
  },
  {
    slug: "connecting-flight-with-a-dog",
    title: "Taking a Connecting Flight With a Dog",
    description: "Check pet acceptance, who handles each transfer and what can happen if a connection changes before booking a multi-leg flight.",
    alt: "Traveller with a leashed dog looking out across an airport from the terminal",
    detailAlt: "Soft pet carrier and carry-on bag beside airport seating",
    sections: [
      ["Find the operating carrier for each flight", "Write down each segment’s route, flight number and operating airline. Ask each carrier whether it accepts your dog and transport mode on that flight. If one agent is handling the whole journey, request confirmation that covers both segments and the connection airport."],
      ["Map the transfer from gate to gate", "Ask where responsibility passes from one carrier or handling company to another. Find out whether you collect and recheck your dog, change terminals or pass through immigration. Confirm what documents the transit authority and carriers expect in each scenario. Get the handover location and responsible contact in writing."],
      ["Choose a connection with room for the actual steps", "Add time for terminal changes, check-in deadlines, inspection appointments or pet relief where available. Ask who contacts you if the dog misses the second flight and where it can be cared for. Compare the full door-to-door journey with a direct route or a planned overnight stop."],
    ],
    checklist: ["Record the operating carrier on both legs.", "Confirm pet acceptance for both segments.", "Get written transfer and recheck instructions.", "Save the missed-connection phone number."],
    sources: [iata],
  },
  {
    slug: "taking-dog-on-ferry",
    title: "Taking Your Dog on a Ferry",
    description: "Compare pet cabins, kennels and vehicle arrangements, then plan check-in, the crossing and getting off the ferry.",
    alt: "Border collie inside a parked car with a passenger ferry in the background",
    detailAlt: "Ferry vehicle deck viewed through the windscreen of a parked car",
    sections: [
      ["Check which pet arrangements your sailing offers", "Ask about the options on the specific vessel and sailing. Find out whether a pet-friendly cabin or kennel requires its own reservation, and what arrangements apply to foot passengers. For a crossing into Great Britain, check that your route and company appear in the applicable official guidance before buying."],
      ["Ask what access you’ll have during the crossing", "If a dog is due to remain in a vehicle, ask when and whether passengers can return, how conditions are monitored and what boarding staff advise for the forecast. If you book a cabin or kennel, check the route to it, the relief areas and what equipment the operator wants you to bring."],
      ["Plan embarkation and disembarkation", "Allow for a document or identity check before boarding. Keep required paperwork with you and put the dog’s lead and harness where you can reach them. Confirm which exit or waiting area is appropriate after docking, then choose a safe place for a short break before continuing your drive."],
    ],
    checklist: ["Confirm the vessel’s pet arrangement.", "Reserve the pet space as well as your ticket.", "Check documents and reporting time.", "Plan a relief stop after getting off."],
    sources: [gbRoutes, iata],
  },
  {
    slug: "returning-home-with-dog-after-international-travel",
    title: "Returning Home With Your Dog After International Travel",
    description: "Build a separate return plan for documents, re-entry checks, transit and pet reservations before leaving home.",
    alt: "Dark Labrador beside a packed bag and pet travel paperwork at a holiday cottage",
    detailAlt: "Two travel document folders on a cottage table beside a dog lead",
    sections: [
      ["Research both directions before you leave", "Look up re-entry guidance for your home country using the actual places your dog will have visited. Record the return route and any transit point. Save the official page and the date checked. Where an authority asks about travel history, make sure your notes cover the full period it requests."],
      ["Find a vet before the return appointment is urgent", "Check whether you need a certificate, endorsement, examination or treatment in the country you are visiting. If a step has a narrow window, identify a local practice and check its operating hours before departure. Store both the outward and return paperwork where you can get to each quickly."],
      ["Check the return carrier separately", "Confirm the dog’s booking and handling arrangements on the return flight or sailing. Recheck the route, health document timing and booking if you change airport, carrier or dates. Keep a simple record of who confirmed each step and when they did so."],
    ],
    checklist: ["Save official re-entry guidance.", "Check each return transit point.", "Locate any vet needed while abroad.", "Confirm the dog’s separate return reservation."],
    sources: [eu, { label: "CDC guidance for bringing a dog into the United States", url: "https://www.cdc.gov/importation/dogs/index.html" }],
  },
  {
    slug: "dog-flight-cancelled-rebooking-checklist",
    title: "Dog Flight Cancelled? A Pet Rebooking Checklist",
    description: "Work through custody, pet space, documents and an overnight plan when a flight changes or is cancelled.",
    alt: "Dog owner checking a phone beside a resting dog and packed suitcase",
    detailAlt: "Dog travel carrier and water bowl in a quiet indoor waiting area",
    sections: [
      ["Confirm who has responsibility for your dog", "If you have already handed the dog over, contact the airline or cargo handler and ask where the dog is, who is caring for it and when you can collect if needed. Record the person’s name and next update time. Follow the handler’s instructions about where to wait or collect."],
      ["Rebook the dog as well as the passenger", "Ask whether there is pet availability on each new leg and whether the aircraft or transport mode changes. Before accepting a route, check transit and entry rules and any dates on the current paperwork. Call the issuing vet or competent authority if the new dates move outside a documented window."],
      ["Prepare for an overnight delay", "Identify pet-friendly accommodation that can take you and your dog at the expected arrival hour, and book ground transport that can fit the carrier. Keep food, water equipment and a familiar item accessible. Save confirmations, new paperwork costs and transport receipts together."],
    ],
    checklist: ["Confirm custody and a contact number.", "Get written pet space confirmation for the new route.", "Check whether paperwork still applies.", "Arrange an overnight option if needed."],
    sources: [iata],
  },
  {
    slug: "dog-flight-temperature-restrictions",
    title: "Dog Flight Temperature Restrictions and Embargoes",
    description: "Check weather restrictions at departure, connection and arrival airports and build an alternative plan for hot or cold conditions.",
    alt: "Boxer beside its owner on a shaded porch before travel",
    detailAlt: "Shaded pavement beside a sunlit terminal facade",
    sections: [
      ["Check all airports on your itinerary", "Ask the operating carrier which temperature policies apply to your route, transport mode and dog, and when the decision is made. Include transfer airports and local times. Weather at one endpoint can look reasonable while a connection sits outside the carrier’s operating conditions."],
      ["Ask about the parts of the journey on the ground", "Find out who handles the dog before boarding, after landing and during any transfer. Ask about handover windows, waiting areas and what happens if there is a delay. If your dog has a health condition or struggles in heat or cold, speak with your vet about the individual dog before settling on a plan."],
      ["Build a fallback itinerary before paying", "Identify a different sailing, flight time or route and check its pet acceptance. Compare booking change terms and make sure a change leaves enough time for documents. Keep the operator’s phone number handy and recheck the actual conditions and acceptance as departure approaches."],
    ],
    checklist: ["Check weather policies at every airport.", "Ask who handles delays on the ground.", "Agree when to reconfirm acceptance.", "Price an alternate date or route."],
    sources: [iata],
  },
  {
    slug: "flying-with-short-nosed-dog",
    title: "Flying With a Short-Nosed Dog",
    description: "Check breed acceptance, discuss the journey with your vet and compare routes or alternatives for a short-nosed dog.",
    alt: "Veterinarian consulting with an owner and a short-nosed dog",
    detailAlt: "Owner holding a short-nosed dog’s harness during a veterinary appointment",
    sections: [
      ["Start with a vet consultation and carrier eligibility", "Give your vet the proposed route, expected travel time and transport mode. Ask about suitability for your specific dog. Ask each operating carrier how it classifies the breed or mix and whether it accepts the dog on that service. Policies can differ by carrier and transport mode."],
      ["Confirm the route and the required carrier together", "If the airline accepts the dog, request its current equipment and documentation requirements in writing. The extra space allowance in IATA’s container guidance applies to the dimensions estimate. The carrier may have separate breed, route, handling or weather conditions that influence acceptance."],
      ["Compare a route with fewer handovers", "Write down the total time from home to collection, any wait during a connection and who looks after the dog at each stage. Depending on the route, investigate direct travel, supported ground transport or a ferry with a suitable pet arrangement. Compare practicality, timing and your vet’s advice before committing."],
    ],
    checklist: ["Discuss the specific journey with a vet.", "Check the carrier’s breed classification.", "Confirm the route and equipment in writing.", "Compare an alternate travel mode."],
    sources: [iata],
  },
  {
    slug: "packing-list-flying-with-dog",
    title: "Packing List for Flying With a Dog",
    description: "Decide what goes in your accessible bag, what the carrier requires at handover and what you will need after landing.",
    alt: "Owner arranging dog travel items on a bench beside a Sheltie",
    detailAlt: "Collapsible water bowl, lead and food pouch laid out for a dog journey",
    sections: [
      ["Keep the handover essentials within reach", "Put the documents your trip requires, the carrier’s written confirmation, the handling company’s number and any booking reference in a folder you can reach quickly. Carry a lead, waste bags and a portable bowl where allowed. Confirm security and destination rules for food or other supplies before packing them."],
      ["Prepare the carrier separately", "Ask the operator which bedding, containers, labels and attachments it expects. Check the actual carrier for usable space after adding permitted supplies. Keep anything needed again at collection in your own bag, especially when the dog travels separately."],
      ["Pack for the first evening as well as the flight", "Set aside what you need at the accommodation: an accessible lead and harness, a familiar mat, a bowl and food you can take through the route. Add the accommodation address, receiving handler’s details and a veterinary contact. Save copies of essentials offline in case mobile data is unavailable."],
    ],
    checklist: ["Put original route documents in an accessible folder.", "Confirm what may go inside the carrier.", "Save collection and accommodation details offline.", "Keep arrival supplies readily available."],
    sources: [iata],
  },
];
