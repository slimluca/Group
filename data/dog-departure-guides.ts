const iata = { label: "IATA guidance for passengers travelling with pets", url: "https://www.iata.org/pets/" };

export const dogDepartureGuides = [
  {
    slug: "airline-pet-reservation-checklist",
    title: "Airline Pet Reservation Checklist",
    description: "Use an email template to ask the operating airline about dog availability, carrier limits, transport mode and written confirmation before booking.",
    alt: "Owner checking a laptop and phone while making travel plans beside a dog",
    detailAlt: "Pet travel carrier, measuring tape and a notebook on an entry table",
    sections: [
      ["Ask the airline that will operate each flight", "Look at the itinerary for who actually operates the service. Keep each flight number and date in your message. Explain whether you want in-cabin travel, accompanied hold transport or a cargo booking, and ask who can confirm availability for the relevant method."],
      ["Use this message to ask for written confirmation", "Hello, I am considering travelling from [origin] to [destination] on [date], on flights [numbers]. I will be travelling with one dog, [breed or mix, age and weight]. The carrier weighs [weight] and measures [external length, width and height]. Could you confirm which pet transport options apply on each segment, whether space is available, the carrier requirements, the fee and how I can get a written pet reservation? My connection is in [airport]. Please also confirm who handles the transfer and what happens if the operating aircraft changes."],
      ["Check what your confirmation actually covers", "Look for the dog’s mode of travel, date and segment list. If the carrier sends the passenger confirmation alone, ask for the pet reference or a written explanation of how to confirm it. Keep the agent or cargo desk details and any deadline for bringing the dog to check-in."],
      ["Know which questions belong with the border authority", "A carrier’s confirmation covers its own arrangements. Use the relevant official sources for entry, transit and return requirements and ask a vet about your dog’s suitability. Reconfirm the pet booking after any schedule change."],
    ],
    checklist: ["Send the exact itinerary and operating airlines.", "Provide dog and carrier dimensions and weight.", "Ask for a pet reference and transfer details.", "Keep a copy of the confirmation offline."],
    sources: [iata],
  },
  {
    slug: "ferry-vs-leshuttle-with-a-dog",
    title: "Ferry vs LeShuttle With a Dog",
    description: "Compare UK–France crossings with your dog, from LeShuttle pet reception and vehicle travel to ferry pet spaces, timings and onward drives.",
    alt: "Small dog with its owner outside a parked car near a Channel shuttle terminal",
    detailAlt: "Stationary vehicle in a bright vehicle shuttle carriage loading area",
    sections: [
      ["Compare the same door-to-door journey", "Write down the drive from home to each terminal, the check-in time, the crossing and the drive onward in France. A shorter crossing may still mean a longer drive or an awkward arrival time. Compare where you can give the dog a safe break before and after travelling."],
      ["Check LeShuttle pet reception and the vehicle setup", "LeShuttle asks owners to check pets in at Pet Reception. Confirm what documents you need for each direction and where to report. Plan your car setup so the dog can travel securely, and keep the dog’s lead and travel paperwork accessible for checks and stops."],
      ["Check the exact ferry sailing and available spaces", "Ferry pet arrangements vary by vessel and route. Check whether the available sailing offers a pet-friendly cabin, kennel or a vehicle-based arrangement. Confirm what access you have to your dog and what happens if a different vessel replaces the scheduled one."],
      ["Choose your return route before booking", "Check which routes and companies are approved for travel back to Great Britain. Record the scheduled arrival time and any applicable treatment or document window. Before accepting a different crossing, make sure it works for the pet reservation and the paperwork."],
    ],
    checklist: ["Compare door-to-door time and safe stops.", "Confirm your crossing’s pet arrangements.", "Check reporting point and timing.", "Verify the approved return and any appointment window."],
    sources: [
      { label: "LeShuttle travelling with pets", url: "https://www.leshuttle.com/uk-en/travelling-with-us/travelling-with-pets" },
      { label: "Brittany Ferries pet accommodation conditions", url: "https://www.brittany-ferries.co.uk/information/terms/holiday-terms" },
      { label: "GOV.UK approved pet travel routes", url: "https://www.gov.uk/bring-pet-to-great-britain/travel-routes-pets" },
    ],
  },
  {
    slug: "collecting-a-dog-from-airport-cargo",
    title: "Collecting a Dog From Airport Cargo",
    description: "Plan who collects your dog, which building to use, what paperwork to keep on hand and how to arrange the drive from the airport.",
    alt: "Owner waiting beside a travel kennel in an unbranded cargo reception area",
    detailAlt: "Airport trolley and a closed travel document folder near a cargo reception desk",
    sections: [
      ["Get the exact collection address and release sequence", "Ask the handling company where the dog is released and what happens between landing and collection. Do not assume the baggage hall and the animal reception building are the same place. Save the precise address, access instructions, working hours and a phone number staffed around the scheduled arrival."],
      ["Check who is authorised to collect the dog", "Ask which booking reference, identification and paperwork the handler needs. If a relative or driver might collect the dog, ask what written authorisation should be prepared and who sends it. Separate customs or veterinary steps from the handler’s release procedure and ask which organisation gives the final release update."],
      ["Book transport that fits the actual crate", "Send the driver the crate’s exterior dimensions and the collection address. Pack water, a lead and harness so they are accessible before leaving the airport. Follow the handler’s instructions and choose a secure, appropriate place to open the kennel. Plan a quiet first stop rather than a busy transfer."],
      ["Plan for an arrival or collection delay", "Write down who cares for the dog while clearance is pending and when you should call for another update. Check how charges are calculated if waiting extends into the evening. Set a backup driver and keep the arrival handler’s number available offline."],
    ],
    checklist: ["Get the release building and staffed number.", "Confirm identification and backup collector authorisation.", "Book a vehicle that fits the crate.", "Confirm the handler’s delay procedure."],
    sources: [iata, { label: "Heathrow information for flying with animals", url: "https://www.heathrow.com/customer-support/faq/travelling-with-animals" }],
  },
  {
    slug: "flying-with-a-large-dog",
    title: "Flying With a Large Dog",
    description: "Check whether the carrier and aircraft can accept a large dog’s loaded kennel, then compare hold and cargo transport, transfers and collection.",
    alt: "Large Great Dane beside its owner and a rigid travel kennel at home",
    detailAlt: "Close-up of a large rigid travel kennel latch and ventilation openings",
    sections: [
      ["Measure your dog and the crate before comparing tickets", "Record the dog’s measurements and use the crate calculator to estimate the usable internal space. Ask the seller for exterior dimensions and container weight. Write down the full loaded weight and confirm the size limits for the aircraft and service as well as the airline’s requirements for crate construction."],
      ["Check which transport mode is available on every leg", "Ask whether the operating carrier accepts the dog as accompanied hold travel or through its cargo service on the route you want. A carrier that handles dogs generally may have different restrictions by aircraft, route, weather or breed. Ask who is responsible between flights if the itinerary includes a transfer."],
      ["Arrange the ground handovers as part of booking", "Check where the kennel can be accepted, who can safely move it and how early you must report. For collection, choose a vehicle that fits the kennel through the actual door opening and leaves space for safe loading. Ask about assistance and whether the chosen reception facility can hold the kennel if you are delayed."],
      ["Choose a backup that also fits the kennel", "Before committing, identify an alternative flight or transport method and check that it can handle the same loaded dimensions. Compare the total travel time, weather conditions, transfer handovers and your dog’s comfort. Ask your vet about the dog’s individual suitability and build in time for kennel training."],
    ],
    checklist: ["Verify internal fit and loaded exterior dimensions.", "Check acceptance on each aircraft.", "Arrange safe handling and an appropriate vehicle.", "Identify an alternative routing that fits the same kennel."],
    sources: [iata],
  },
];
