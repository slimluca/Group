import type { GlobalGuide } from "./global-guides";

const careImages = "/images/doghavengroup/care-guides";
const boardingSource = { label: "RSPCA guidance on choosing dog boarding and daycare", url: "https://www.rspca.org.uk/adviceandwelfare/pets/dogs/environment/kennels" };
const adoptionSource = { label: "RSPCA guide to settling a rescue dog at home", url: "https://www.rspca.org.uk/documents/d/rspca/p94-pre-adoption_booklet_dogs_web-1" };
const introductionSource = { label: "Dogs Trust guidance on introducing dogs", url: "https://www.dogstrust.org.uk/dog-advice/life-with-your-dog/at-home/introducing-new-puppy" };
const adoptionQuestions = { label: "American Kennel Club questions to ask a shelter", url: "https://www.akc.org/press-center/articles-resources/facts-and-stats/top-questions-getting-shelter-dog/" };

export const dogCareGuides: GlobalGuide[] = [
  {
    slug: "dog-sitter-instructions-template",
    title: "Dog Sitter Instructions Template",
    description: "Create a printable or copyable dog sitter care sheet with feeding, walks, home routines, backup contacts and emergency arrangements.",
    eyebrow: "Dog care handover",
    hero: { src: `${careImages}/dog-sitter-instructions-template.webp`, alt: "Dog owner and sitter reviewing a care sheet at the doorstep beside a small dog" },
    detail: { src: `${careImages}/dog-sitter-instructions-template-detail.webp`, alt: "House keys, food pouch, dog lead and care notes ready for a sitter" },
    intro: [
      "A useful handover tells your sitter what a normal day looks like and who to call when it changes. Walk through the routine together before you leave. Keep a single current copy so a friend covering the evening uses the same instructions as the main sitter.",
      "Use the template below as a handover sheet. Add only the access and contact details the sitter needs, share the sheet privately and use your veterinary practice’s instructions for any prescribed treatment.",
    ],
    sections: [
      { title: "Write down the morning and evening routine", body: ["Specify meal times, food amount and where supplies are stored. Include the usual toilet route, lead or harness, how the dog enters and leaves the house and any gate or door that must stay shut. Explain what the sitter should observe if the dog skips a normal activity."] },
      { title: "Explain situations the sitter should avoid", body: ["Flag things that make your dog uncomfortable, such as an unfamiliar dog at the door, children moving quickly or a crowded lift. Describe the route and spaces the dog knows and identify where it can rest quietly. If you have restrictions from a vet or behaviour professional, use their current written advice."] },
      { title: "Agree who can act if you are unavailable", body: ["Give the sitter a direct number for your regular veterinary practice and the out-of-hours service. Tell them who can collect the dog or make decisions if you are unreachable, and pre-arrange what your vet needs to authorise care. A short discussion before the booking is easier than trying to settle it during a delayed flight."] },
    ],
    checklist: ["Walk through the house and street routine together.", "Show the sitter where food, leads and cleaning supplies are stored.", "Confirm the backup contact and veterinary instructions.", "Share the completed instructions privately."],
    related: [{ href: "/guides/choosing-a-dog-boarding-kennel", label: "Compare a boarding kennel with home sitting" }, { href: "/downloads/global-dog-owner-starter-guide", label: "Download the dog owner starter guide" }],
    sources: [boardingSource],
  },
  {
    slug: "choosing-a-dog-boarding-kennel",
    title: "How to Choose a Dog Boarding Kennel",
    description: "Use a kennel visit checklist to compare staffing, exercise, sleeping arrangements, handovers and evening or emergency cover.",
    eyebrow: "Boarding and pet care",
    hero: { src: `${careImages}/choosing-a-dog-boarding-kennel.webp`, alt: "Dog owner and member of staff visiting a boarding facility with a calm dog" },
    detail: { src: `${careImages}/choosing-a-dog-boarding-kennel-detail.webp`, alt: "Empty indoor dog boarding pen with bedding and a water bowl" },
    intro: [
      "A boarding decision should reflect your dog’s actual daily routine. Ask what happens at opening, during the middle of the day and overnight, including which staff are present and how they handle dogs who need more space.",
      "Where licensing applies, check that approval is current for the actual business and premises. The RSPCA’s guidance describes licence and welfare considerations for England. Use the appropriate authority for your own location.",
    ],
    sections: [
      { title: "Ask to see a normal day", body: ["Request a visit when the facility is operating. Ask how sleeping areas are laid out, where dogs can relieve themselves and how exercise is organised. Find out whether dogs meet in groups, how staff decide who can share a space and what they do when a dog needs an individual routine."] },
      { title: "Check the handover and after-hours arrangements", body: ["Ask who is responsible when the daytime team leaves, how they monitor the dogs, who can authorise a vet visit and how they update owners. Find out whether your dog’s food, current instructions and usual equipment can be accommodated, and what needs to be brought from home."] },
      { title: "Compare the full boarding cost and conditions", body: ["Request a price for the exact drop-off and collection times and ask whether late collection, extra walks, medication support or special feeding incur a separate charge. Check cancellation terms and whether a shorter visit can help everyone assess the arrangement before a long booking."] },
    ],
    checklist: ["Check the applicable licence and premises if required locally.", "Ask about individual exercise and overnight staffing.", "Get veterinary and emergency arrangements in writing.", "Confirm fees and collection policies for your actual dates."],
    related: [{ href: "/guides/dog-sitter-instructions-template", label: "Make a dog sitter instructions sheet" }, { href: "/lab/global-dog-cost-calculator", label: "Include boarding in your dog ownership budget" }],
    sources: [boardingSource],
  },
  {
    slug: "renting-with-a-dog-viewing-checklist",
    title: "Renting With a Dog: A Property Viewing Checklist",
    description: "Check written pet permission, building rules, exits, noise, exercise routes and the everyday routine before choosing a rental.",
    eyebrow: "Housing and dog care",
    hero: { src: `${careImages}/renting-with-a-dog-viewing-checklist.webp`, alt: "Renter with a whippet viewing the entrance of a prospective apartment" },
    detail: { src: `${careImages}/renting-with-a-dog-viewing-checklist-detail.webp`, alt: "Dog lead and entry mat beside a secured gate inside an apartment" },
    intro: [
      "Walk through a normal day at the viewing. Start at the front door, follow the route to the nearest suitable outdoor break and think about how you would do the same trip in bad weather, late at night or with shopping in one hand.",
      "Request written permission and access the current lease and building rules. Rules and rights vary by jurisdiction and property, so verify them locally and document any conditions the landlord agrees to before you commit.",
    ],
    sections: [
      { title: "Check the property and the building", body: ["Ask whether the property owner and building management both need to approve a pet. Check for conditions that affect common areas, access routes, gates and permitted outdoor spaces. Note any existing damage during the inspection so the move-in record accurately describes the property."] },
      { title: "Walk the route from the door to outside", body: ["Look at lifts, stairwells, shared doors, blind corners and how busy the route is. Check where your dog can wait while you open a door, what happens when the lift is out and whether there is a sensible alternative route during rush hour. Assess the actual distance to the first suitable outdoor spot."] },
      { title: "Prepare a short written request", body: ["Describe the individual dog, your day-to-day care arrangements and one contact or reference if it is relevant and you have permission to share it. Ask for written confirmation of rules and any expected charges. Keep a copy of the final agreement alongside the rental documents."] },
    ],
    checklist: ["Obtain current lease and building pet rules.", "Test the entrance, stairs and first relief route.", "Find a quiet resting area in the unit.", "Get agreed conditions in writing."],
    related: [{ href: "/academy/apartment-dog-ownership", label: "Plan everyday apartment dog care" }, { href: "/guides/best-dogs-for-apartments", label: "Compare dog traits for apartment living" }],
    sources: [{ label: "Dogs Trust resources on renting with pets", url: "https://www.dogstrust.org.uk/about-us/what-we-do/professionals/landlords" }],
  },
  {
    slug: "first-week-with-a-rescue-dog",
    title: "The First Week With a Rescue Dog",
    description: "Prepare the first evening, set a quiet daily routine and keep a practical handover record during your rescue dog’s first week at home.",
    eyebrow: "Adoption and settling in",
    hero: { src: `${careImages}/first-week-with-a-rescue-dog.webp`, alt: "Recently adopted dog resting on a mat in a quiet living room" },
    detail: { src: `${careImages}/first-week-with-a-rescue-dog-detail.webp`, alt: "Quiet dog resting area with bedding and an accessible water bowl" },
    intro: [
      "A new home means unfamiliar people, sounds, floors, smells and routines. Give the dog predictable access to a quiet resting area, water and regular opportunities to go outside. Ask the rescue which familiar routines or supplies you can carry over.",
      "The first week is an observation period. Note how your dog settles after activity, which areas it chooses and what seems difficult. Use what you learn to adjust the plan with the rescue rather than judging progress against a fixed number of days.",
    ],
    sections: [
      { title: "Prepare before collection", body: ["Agree on a safe handover, bring suitable travel equipment, and collect the dog’s current food information and available veterinary records. Prepare a quiet rest area and block gaps in gates or doors. Decide who will handle meals, walks and calls to the rescue during the first days."] },
      { title: "Keep the first evening simple", body: ["Give your dog time to explore the prepared area without a steady stream of visitors. Repeat familiar breaks and meal times where possible. Keep entrances controlled when people come or go, and use the rescue’s instructions when managing any introductions to household children or animals."] },
      { title: "Build a short record for the first week", body: ["Write down feeding, rest, toileting and the situations that appeared comfortable or difficult. If you are worried about a change in health, contact a vet. If the dog repeatedly struggles in a particular situation, ask the rescue or a qualified reward-based behaviour professional for advice."] },
    ],
    checklist: ["Collect care notes and available vet records.", "Make one quiet area ready before collection.", "Keep the first evening predictable.", "Record concerns for the rescue or vet."],
    related: [{ href: "/guides/questions-to-ask-before-adopting-a-dog", label: "Ask the rescue the right questions before adoption" }, { href: "/guides/introducing-a-new-dog-to-your-dog", label: "Plan introductions to a dog already at home" }],
    sources: [adoptionSource],
  },
  {
    slug: "questions-to-ask-before-adopting-a-dog",
    title: "Questions to Ask Before Adopting a Dog",
    description: "Ask a dog shelter about the individual dog’s history, observed behaviour, care needs, household fit and post-adoption support.",
    eyebrow: "Adoption planning",
    hero: { src: `${careImages}/questions-to-ask-before-adopting-a-dog.webp`, alt: "Shelter worker talking with a prospective adopter while a dog waits on a lead" },
    detail: { src: `${careImages}/questions-to-ask-before-adopting-a-dog-detail.webp`, alt: "Shelter intake notes and a dog lead on an outdoor table" },
    intro: [
      "A shelter conversation is most useful when you describe your actual household. Explain who lives there, what an ordinary working day looks like and whether the dog would use stairs, a lift, a shared entrance or a garden.",
      "Ask which information comes from observations, documented history or reports from a previous household. Where something is unknown, ask what support the shelter provides for planning around it.",
    ],
    sections: [
      { title: "What has the shelter observed?", body: ["Ask the team when the dog last lived in a home, what it finds relaxing and what situations have been difficult. If the dog has met children, dogs or cats, ask what happened and where. Ask how the dog reacted to visitors, the lead and transport when staff observed it directly."] },
      { title: "What care and records transfer with the dog?", body: ["Ask for the feeding routine, available veterinary and identification records, any current care instructions and the equipment staff know the dog can use comfortably. Note expenses you should allow for after adoption and confirm which action needs your veterinarian’s input."] },
      { title: "How will the handover and follow-up work?", body: ["Find out who should attend a second meeting, whether the shelter helps with an introduction to a resident dog and what collection day looks like. Ask whether a trained staff member is available after placement and what the supported next steps are if you need help."] },
    ],
    checklist: ["Describe your household and workday honestly.", "Ask where and when behaviours were observed.", "Confirm current care and available records.", "Save the shelter’s follow-up contact."],
    related: [{ href: "/guides/first-week-with-a-rescue-dog", label: "Prepare the first week at home" }, { href: "/downloads/global-dog-owner-starter-guide", label: "Download the dog owner starter guide" }],
    sources: [adoptionQuestions, adoptionSource],
  },
  {
    slug: "introducing-a-new-dog-to-your-dog",
    title: "Introducing a New Dog to Your Dog",
    description: "Plan a supported first meeting, a parallel walk and separate resting and feeding areas when a new dog joins your home.",
    eyebrow: "Multi-dog households",
    hero: { src: `${careImages}/introducing-a-new-dog-to-your-dog.webp`, alt: "Two adults walking separate dogs with space between them on a park path" },
    detail: { src: `${careImages}/introducing-a-new-dog-to-your-dog-detail.webp`, alt: "Two separate dog resting areas divided by a closed pet gate" },
    intro: [
      "Ask the rescue or breeder how an introduction can be supported and what they know about both dogs’ previous interactions. Share any history of fights, fear or guarding. Get individual help before a meeting if you have a history that makes it difficult to manage the dogs safely.",
      "Plan space and two adult handlers. Dogs Trust explains how to arrange a gradual meeting outside the home, then manage time together and time apart while both dogs get used to the change.",
    ],
    sections: [
      { title: "Arrange an outdoor first meeting with room to move", body: ["Choose a suitable quiet location with enough space to increase distance. Give each handler their own dog and agree what to do if either dog wants to move away. Consider walking in the same direction with room between them rather than asking for an immediate close greeting. Follow the rescue’s guidance for your specific dogs."] },
      { title: "Set up the home before both dogs arrive", body: ["Prepare individual resting and feeding spaces and secure any barriers you plan to use. Put high-value items away before shared time and provide each dog with a place where it can rest undisturbed. Establish how you will handle narrow doors and the arrival of visitors."] },
      { title: "Build shared time gradually", body: ["Keep early shared periods short and supervised. Give both dogs time apart and protect their normal rest. If either dog repeatedly struggles to disengage, the situation escalates, or you are unsure how to proceed, separate them safely and seek help from the rescue or a qualified behaviour professional."] },
    ],
    checklist: ["Ask what the rescue knows about each dog.", "Arrange two handlers and a quiet meeting space.", "Set up separate resting and feeding locations.", "Increase shared time only as both dogs settle."],
    related: [{ href: "/guides/first-week-with-a-rescue-dog", label: "Read the rescue dog’s first-week plan" }, { href: "/academy/dog-behavior-basics", label: "Learn about everyday dog behaviour" }],
    sources: [introductionSource],
  },
];
