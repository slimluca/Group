import { dogCityTravelGuides } from "./dog-city-travel-guides";
import type { GlobalGuide } from "@/data/global-guides";

export const dogFriendlyCities: GlobalGuide[] = [
  ...dogCityTravelGuides,
  {
    slug: "london",
    title: "Living With a Dog in London: Parks, Housing, Transport and Daily Routines",
    description: "A practical London dog-owner guide covering rented housing, park access, public transport, busy streets, weather and realistic weekday routines.",
    eyebrow: "Dog-friendly cities · London, United Kingdom",
    hero: { src: "/images/doghavengroup/cities/london-whippet.webp", alt: "A Whippet walking with its owner through a leafy London-style city park" },
    intro: ["London can offer a rich dog life, but it is not one experience. A dog living beside a large park, a flat near a busy road and a rented home on the edge of the city may face completely different routines. Transport, stair access, housing permission, noise, pavement time and nearby quiet spaces all deserve attention.", "The most successful London dog households plan for both stimulation and decompression. A dog may enjoy a park walk but still find crowded pavements, construction, buses and narrow communal spaces difficult. The city works best when owners know where the dog can walk, rest, toilet, travel and recover."],
    sections: [
      { title: "Housing and the weekday test", body: ["Read the tenancy agreement, pet terms and building rules before committing to a dog. Ask how lifts, communal gardens, deposits, repairs and emergency access are handled. A dog-friendly landlord does not automatically mean every part of the building is easy for a puppy, senior dog or large breed.", "Map the actual weekday from front door to first quiet walking route. Consider work hours, a dog walker or sitter, rainy days, illness and the time needed for calm training rather than assuming the nearest green space solves everything."] },
      { title: "Parks, leads and crowded routes", body: ["London parks and commons can have different rules, seasonal sensitivities and areas where leads are expected. Livestock, wildlife, children, cyclists and other dogs change the risk picture. A reliable lead routine and a recall that is still backed by sensible management are more important than finding a perfect off-lead photograph.", "Give dogs space to observe without being forced into greetings. Quiet routes and off-peak walks can be valuable for dogs that find the city intense."] },
      { title: "Transport and rainy-day planning", body: ["Check the current rules for the exact operator and service before travelling. A dog that is calm in a station may still need a carrier, a short practice journey or a different route at rush hour. Have an indoor enrichment plan for wet weather, heat and days when the normal park walk is not sensible."] }
    ],
    checklist: ["Confirm written rental and building permission", "Walk the route to a quiet green space", "Check the exact transport operator's current rules", "Create a rainy-day enrichment routine", "Plan care for workdays, illness and travel"]
  },
  {
    slug: "cape-town",
    title: "Living With a Dog in Cape Town: Climate, Coastal Walks, Housing and Safety",
    description: "Plan dog ownership in Cape Town with practical guidance on heat, coastal routes, secure homes, transport, neighbourhood routines and changing weather.",
    eyebrow: "Dog-friendly cities · Cape Town, South Africa",
    hero: { src: "/images/doghavengroup/cities/cape-town-portuguese-water-dog.webp", alt: "A Portuguese Water Dog walking with its owner along a Cape Town-style coastal promenade" },
    intro: ["Cape Town offers beaches, mountain routes, suburban streets and varied neighbourhoods, but a dog-friendly life still depends on the exact home and routine. Heat, strong sun, wind, water, secure fencing, traffic and local access rules can change the experience from one suburb to the next.", "Owners should think beyond the scenic walk. A dog needs safe transport, shade, water, identification, a secure home and a plan for days when heat, wind, fire risk or crowded routes make the usual outing unsuitable."],
    sections: [
      { title: "Coastal beauty still needs heat planning", body: ["Early or late walks may be safer than midday exercise, especially on exposed pavement or sand. Carry water, check the surface with your hand and give the dog a shaded place to recover. Ocean access does not remove the need for supervision around currents, rocks, slippery surfaces and unfamiliar water.", "Hot, windy or smoky conditions can change quickly. Build a lower-energy routine with scent work, training and indoor enrichment so the dog is not dependent on one long outdoor outing."] },
      { title: "Home security and neighbourhood routines", body: ["Secure gates, doors and fencing matter in a city where dogs may encounter traffic, unfamiliar animals or unsafe exits. Decide how visitors, delivery drivers, maintenance workers and power interruptions will be managed. A beautiful garden is useful only when the dog can use it safely.", "Choose routes based on the individual dog's confidence and traffic tolerance. Quiet streets, controlled lead work and gradual exposure are often better than forcing a nervous dog into busy public areas."] },
      { title: "Travel, veterinary care and local checks", body: ["Identify a daytime veterinarian and an emergency option before the dog needs one. Plan how the dog will travel to the beach, park, groomer or clinic, and check local rules for public spaces, accommodation and transport. Countrywide assumptions are less useful than current information for the exact area."] }
    ],
    checklist: ["Create shade and water points at home", "Check pavement and weather before walks", "Audit gates, fencing and visitor access", "Save daytime and emergency veterinary contacts", "Check current rules for beaches and public spaces"]
  },
  {
    slug: "rome",
    title: "Living With a Dog in Rome: Historic Streets, Heat, Housing and Everyday Care",
    description: "A Rome dog-owner guide covering apartment routines, hot streets, transport questions, historic-centre walking and practical planning for daily life.",
    eyebrow: "Dog-friendly cities · Rome, Italy",
    hero: { src: "/images/doghavengroup/cities/rome-dachshund.webp", alt: "A Dachshund sitting with its owner at an outdoor cafe on a warm Italian historic street" },
    intro: ["Rome can be an engaging city for dogs and owners, with neighbourhood walks, outdoor life and a strong social rhythm. It also brings heat, stone pavements, traffic, scooters, stairs, crowded streets and buildings that were not designed around modern pet routines.", "A good Roman dog routine balances exploration with quiet. A dog that joins a cafe or piazza outing may still need a shaded rest, shorter midday walks and a calm way to move through narrow or noisy streets."],
    sections: [
      { title: "Historic streets and summer surfaces", body: ["Stone and asphalt can become uncomfortable in the heat. Walk when conditions are kinder, carry water and give the dog breaks away from the hottest surfaces. Small dogs and dogs with short coats are not automatically protected from heat, and large or thick-coated dogs may need even more adjustment.", "Use the city as a gradual training environment. Scooters, crowds, outdoor dining, bells and narrow entrances can be introduced in small steps rather than treated as background noise every dog should tolerate immediately."] },
      { title: "Apartments, stairs and shared buildings", body: ["Check the rental agreement, condominium rules and lift arrangements. Consider whether the dog can manage stairs, whether neighbours will hear barking and how toilet breaks work during long workdays. A ground-floor home may solve one problem while creating another if it has poor shade or insecure access.", "Make a quiet place inside the home and protect the dog's rest. City life should not mean constant participation in every outing."] },
      { title: "Public transport and local verification", body: ["Rules can vary by operator and service, so verify the current conditions before travelling. Carry the equipment the dog actually uses well, and practise short trips before relying on public transport for a long day. Local veterinary and emergency contacts should be stored with the travel documents."] }
    ],
    checklist: ["Plan summer walks around heat and pavement", "Check written apartment and condominium rules", "Practise calm exposure to traffic and crowds", "Build quiet rest into social outings", "Verify current transport and public-space rules"]
  },
  {
    slug: "melbourne",
    title: "Living With a Dog in Melbourne: Parks, Weather, Housing and Active City Life",
    description: "Plan life with a dog in Melbourne with guidance on parks, changing weather, rental homes, exercise, public spaces and responsible city routines.",
    eyebrow: "Dog-friendly cities · Melbourne, Australia",
    hero: { src: "/images/doghavengroup/cities/melbourne-australian-shepherd.webp", alt: "An Australian Shepherd walking with its owner beside a green Melbourne-style city park" },
    intro: ["Melbourne can suit many different dog lifestyles, from leafy inner neighbourhoods to apartment living and outer-suburban homes. The city also asks owners to plan around changing weather, heat, public-space rules, rental conditions, traffic and the dog's ability to settle after an active outing.", "The best routine is not the one with the most kilometres. It is the one that combines sniffing, movement, training, rest and safe access to the places the household can reach consistently."],
    sections: [
      { title: "Parks are useful when the dog is ready for them", body: ["A large park can provide wonderful enrichment, but it may also include cyclists, sports, children, wildlife and busy off-lead areas. Check local restrictions and choose the part of the park that matches the dog's confidence and recall. A long line or lead may be more appropriate than an optimistic release.", "Teach the dog how to return to calm after excitement. Decompression walks, sniffing and quiet observation can be as important as energetic games."] },
      { title: "Weather, smoke and seasonal changes", body: ["Melbourne conditions can change within a day. Plan shade and water for warm weather, safe indoor enrichment for rain and a lower-exposure option when smoke or extreme conditions affect the air. Check paws after hot surfaces and watch the dog rather than relying only on a weather number.", "Dogs differ in coat, age, health and fitness. The same walk may be comfortable for one dog and too much for another."] },
      { title: "Renting, transport and active households", body: ["Read the rental and strata rules carefully, then plan how the dog will reach the park, groomer and veterinarian without assuming every service accepts animals in the same way. Active owners should also create a quiet version of the day for illness, work pressure or recovery."] }
    ],
    checklist: ["Check local park and off-lead rules", "Build hot, wet and smoky-weather alternatives", "Confirm rental and strata permission", "Plan safe transport to daily destinations", "Teach settling after active outings"]
  }
];
