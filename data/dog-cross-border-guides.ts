const cdc = { label: "CDC dog entry requirements", url: "https://www.cdc.gov/importation/dogs/index.html" };
const cdcForm = { label: "CDC Dog Import Form instructions", url: "https://www.cdc.gov/importation/dogs/dog-import-form-instructions.html" };
const cfia = { label: "Canadian Food Inspection Agency pet travel guidance", url: "https://inspection.canada.ca/en/travelling-pets-food-plants/travelling-pets" };

export const dogCrossBorderGuides = [
  {
    slug: "taking-a-dog-to-spain-from-uk",
    title: "Taking a Dog to Spain From the UK",
    description: "Compare a direct ferry to Spain with driving through France, then check dog paperwork at your first EU arrival and plan the return to Great Britain.",
    alt: "Traveller with a spaniel and a parked car near a Spanish ferry terminal",
    detailAlt: "Dog lead and travel document wallet at a ferry terminal",
    sections: [
      ["Decide where you enter the European Union", "A direct ferry from Great Britain arrives in Spain. A Channel crossing followed by a drive to Spain may place your first EU entry in France. Note your first arrival port, onward route and return port before checking paperwork. Spain’s agriculture ministry provides separate guidance for pets arriving directly from Great Britain, including the need to use an authorised travellers’ point of entry."],
      ["Compare the whole crossing and drive", "Ask the ferry operator what pet spaces are available on the actual sailings you are considering. Check cabin or kennel access, whether the operator accepts your vehicle or passenger arrangement, and when you present the dog’s documents. For a drive through France, identify a dependable overnight stop, book a room that will take your dog and leave time for the second day’s drive."],
      ["Schedule the vet against the actual entry date", "Tell your official vet your first EU port and arrival date. Confirm the accepted document and the timing of any vaccinations or other steps your dog needs. The departure day and EU arrival day can be different on a long sailing, so use the event specified by the official guidance when checking time windows."],
      ["Protect the return plan", "Choose your route back into Great Britain and check which company, route and paperwork the authorities accept. If a treatment appointment applies, find a practice you can reach from your last overnight stop and calculate its window from the expected entry time. Keep a second crossing option in your notes and recheck the appointment if the return changes."],
    ],
    checklist: ["Identify the first EU port.", "Confirm the ferry’s pet space and check-in instructions.", "Check the certificate against the arrival date.", "Plan the Great Britain return and any vet appointment."],
    sources: [
      { label: "Spain’s agriculture ministry guidance for UK pet travel", url: "https://www.mapa.gob.es/en/ministerio/ministerio-exterior/brexit/animales-compania" },
      { label: "GOV.UK travel to the EU with your pet", url: "https://www.gov.uk/taking-your-pet-abroad" },
      { label: "GOV.UK pet entry requirements for Great Britain", url: "https://www.gov.uk/bring-pet-to-great-britain" },
    ],
  },
  {
    slug: "bringing-a-dog-to-usa-from-canada",
    title: "Bringing a Dog to the USA From Canada",
    description: "Check the CDC Dog Import Form, your dog’s travel history and arrival arrangements before driving or flying from Canada into the United States.",
    alt: "Black Labrador inside a stationary vehicle near a wooded border approach",
    detailAlt: "Dog harness and travel paperwork on a parked vehicle seat",
    sections: [
      ["Start with your dog’s travel history", "Write down the countries your dog has been in during the six months before US entry. The starting point of your current drive or flight is only one part of the CDC assessment. A dog that has recently been in a country classified as high risk may have different requirements than a dog whose travel history is limited to low-risk or dog rabies-free countries."],
      ["Complete the correct form for each dog", "Use the CDC’s own instructions and verify the information against your dog’s records. The CDC requires a Dog Import Form for each dog, and its entry guidance explains which additional steps may apply. Keep the receipt available offline and check whether changes to the itinerary or dog’s travel history require you to update the information."],
      ["Prepare for the actual border crossing", "For a road journey, record the crossing you intend to use and save copies of the dog’s records where you can reach them. For air travel, check what the operating airline requires at check-in and whether your planned airport is compatible with the CDC pathway you are using. Check applicable state and other federal rules alongside the CDC requirements."],
      ["Make a separate plan to return to Canada", "Use the CFIA tool for the return journey rather than assuming that US entry paperwork will cover Canadian re-entry. Record who will travel with the dog and the purpose of the trip. Check any pet food you plan to carry separately from the dog’s own documentation."],
    ],
    checklist: ["Record the dog’s six-month travel history.", "Use the CDC pathway that matches that history.", "Keep the form receipt and any supporting records available.", "Check the return to Canada before leaving."],
    sources: [cdc, cdcForm, cfia],
  },
  {
    slug: "bringing-a-dog-to-canada-from-usa",
    title: "Bringing a Dog to Canada From the USA",
    description: "Use Canada’s pet import guidance for the dog’s age, origin and purpose of travel, and plan the paperwork for both sides of the border.",
    alt: "Owners with a white dog reviewing a driving route in a parked car by a Canadian lake",
    detailAlt: "Dog travel bowl and spare lead in the open rear hatch of a parked car",
    sections: [
      ["Look up the exact movement in the CFIA tool", "Use the Canadian Food Inspection Agency’s current pet travel guidance and enter the applicable details about the dog. The purpose of the trip matters. A personal pet accompanying its owner may be assessed differently from a dog moving for adoption, resale or another purpose. Confirm the right category before relying on a checklist from someone else’s trip."],
      ["Check the original documents against the dog", "Ask which identification and vaccination evidence the CFIA pathway expects, who must issue it and whether inspection or other steps apply. Compare the dog’s details against the records you plan to present. Keep originals or accepted formats accessible and save a backup copy if your phone loses service."],
      ["Plan for the border and the drive beyond it", "Check the border location, opening information and any arrangements for a pet inspection where required. Give yourself time for a delayed crossing. Carry a secure lead, an accessible water bowl and only the pet food you are permitted to bring. Book accommodation in advance if the onward trip is long."],
      ["Check the requirements to re-enter the United States", "The return requires its own research. Start with the CDC pathway for dogs and review the dog’s recent travel history. Complete any applicable form and verify what the operating carrier or state may require. If you are taking a holiday rather than relocating, finish this research before driving north."],
    ],
    checklist: ["Choose the correct CFIA movement category.", "Check acceptable documentation against the dog’s records.", "Confirm your crossing and any inspection arrangements.", "Plan the CDC steps for the return."],
    sources: [cfia, cdc, cdcForm],
  },
  {
    slug: "bringing-a-dog-to-germany-from-usa",
    title: "Bringing a Dog to Germany From the USA",
    description: "Plan the EU certificate, USDA endorsement and first EU arrival when flying a dog from the United States to Germany.",
    alt: "Shepherd mix and its owner with luggage on a cobbled German railway plaza",
    detailAlt: "Packed dog carrier and blanket at a German train concourse",
    sections: [
      ["Match your dates to the right APHIS pathway", "Open the USDA APHIS Germany page and tell your veterinarian when the dog and owner will travel. Also say who accompanies the dog and the purpose of the movement. The official pathway determines the correct certificate and endorsement process. Any plan that places the dog on a separate flight needs these dates checked before booking."],
      ["Check identification, health records and endorsement", "Ask the accredited veterinarian how the dog’s identification and vaccination history affect the itinerary. Confirm the appointment window, how the certificate will be endorsed, and which documents must accompany the dog. Keep the airline’s acceptance confirmation with the paperwork so the person doing the handover has everything in one folder."],
      ["Identify the first EU entry airport", "A ticket to Berlin, Hamburg or Munich may connect through another EU country. Check where the dog is first presented for entry and who handles it during the connection. Ask the airline if the dog is collected, inspected or rechecked, and whether a change of airport would change the documentation or handler."],
      ["Plan from the German airport to your accommodation", "Decide whether you will use a vehicle or a train and check the actual operator’s pet rules. Verify where a cargo arrival is collected and how long the handover may take. If using rail, allow enough space for the kennel, luggage and dog, and leave time before the next departure."],
    ],
    checklist: ["Confirm the APHIS certificate category.", "Plan the accredited vet and endorsement.", "Locate the first EU entry point.", "Confirm German ground transport and collection."],
    sources: [
      { label: "USDA APHIS pet travel to Germany", url: "https://www.aphis.usda.gov/pet-travel/us-to-another-country-export/pet-travel-us-germany" },
      { label: "German Missions in the United States pet travel guidance", url: "https://www.germany.info/us-en/service/pets-900688" },
    ],
  },
  {
    slug: "moving-to-australia-with-a-dog",
    title: "Moving to Australia With a Dog",
    description: "Start with Australia’s origin-country category, then plan veterinary preparation, import approval, a suitable flight and quarantine collection.",
    alt: "Traveller with a kelpie beside a broad airport window overlooking trees",
    detailAlt: "Rigid travel kennel beside a folding trolley at a cargo reception facility",
    sections: [
      ["Find the correct pathway before choosing a flight", "Australia’s Department of Agriculture, Fisheries and Forestry groups places of export into different categories. Use its approved-country list and relevant step-by-step guidance for the actual country of export. If your dog has lived in another country or would be exported from a different place, check which residence and eligibility requirements apply before committing to dates."],
      ["Put the preparation steps in order", "Ask an appropriate vet or the competent authority to confirm the sequence for identification, any official verification, vaccinations, testing and documents under the selected pathway. Put the steps and their evidence on a calendar. Reserve flexibility for test results or a revised schedule, particularly if a later appointment must follow an earlier step by a specified interval."],
      ["Coordinate permit, approved arrival and quarantine", "Use the government pathway to check whether an import permit and quarantine booking are required and at which point you can arrange them. Ask who will receive the dog on arrival and where it is transferred. Confirm the conditions and expected arrangements with the official facility rather than assuming a particular stay length applies to every dog."],
      ["Plan collection and the first day after release", "Keep the collection or delivery details, any import paperwork and the onward accommodation together. Reserve a vehicle with enough room for the kennel if you are collecting it. Arrange a quiet first evening and keep the vet’s contact details to hand in case you have any concerns after travel."],
    ],
    checklist: ["Identify the official country-of-export pathway.", "Put veterinary steps in the required order.", "Coordinate permit, approved arrival and quarantine if applicable.", "Confirm who will collect the dog after release."],
    sources: [
      { label: "Australian government step-by-step dog import guidance", url: "https://www.agriculture.gov.au/biosecurity-trade/cats-dogs/how-to-import/step-by-step-guides" },
      { label: "Australian government quarantine and import questions", url: "https://www.agriculture.gov.au/cats-dogs/frequently-asked-questions" },
    ],
  },
  {
    slug: "taking-a-dog-on-trains-in-europe",
    title: "Taking a Dog on Trains in Europe",
    description: "Compare pet policies for European rail journeys, including Eurostar, SNCF, Deutsche Bahn and Trenitalia, before booking a multi-operator route.",
    alt: "Border collie resting near its owner inside a European intercity train",
    detailAlt: "Soft dog carrier beside the feet of a seated railway passenger",
    sections: [
      ["Check each train, not only the country", "Write down the operator and exact service for every leg. Regional trains, long-distance trains and international services may have different rules even where the same company sells the passenger ticket. Confirm how the policy describes carriers, leads, muzzles, pet fares, seat restrictions and advance reservations."],
      ["Treat a Channel leg as a separate booking decision", "Eurostar’s pet policy excludes ordinary pets on its trains to and from London and some other named routes. Check the exact service before buying tickets and review the separate assistance-dog policy where applicable. For a holiday with a pet, compare an appropriate ferry or vehicle shuttle for the Channel and book onward rail separately."],
      ["Compare French, German and Italian legs", "SNCF distinguishes carried pets from dogs travelling on a lead, Deutsche Bahn distinguishes small pets in containers from larger dogs, and Trenitalia publishes guidance by service family. Use each official policy when choosing the train and confirm that your dog’s specific equipment and reservation are accepted before purchase."],
      ["Leave room for station transfers", "Check whether a connection involves a different station, a tram, or a bus replacement that has separate pet rules. Allow time for lifts, a short break and reaching the right platform with your carrier. Keep the dog’s rail ticket, any route paperwork and the operator’s policy available offline."],
    ],
    checklist: ["Identify the operator and service for every leg.", "Check carrier, lead, muzzle and ticket rules.", "Verify the Channel crossing separately.", "Allow time for station changes and breaks."],
    sources: [
      { label: "Eurostar pet policy", url: "https://help.eurostar.com/faq/rw-en/question/Can-I-take-my-pet-on-Eurostar" },
      { label: "SNCF pet policy", url: "https://www.sncf-voyageurs.com/en/travel-with-us/plan-your-trip/travel-with-your-pet/" },
      { label: "Deutsche Bahn pet policy", url: "https://www.bahn.de/faq/wie-kann-ich-mein-tier-mit-auf-reisen-nehmen" },
      { label: "Trenitalia pet policy", url: "https://www.trenitalia.com/en/services/travelling-with-your-pet.html" },
    ],
  },
];
