type ResourceTopic = { title: string; text: string };

export type DownloadResource = {
  title: string;
  slug: string;
  description: string;
  relatedHref: string;
  relatedLabel: string;
  filename: string;
  image: string;
  pageCount: number;
  topics?: ResourceTopic[];
};

export const downloadResources: DownloadResource[] = [
  {
    title: "Global Dog Owner Starter Guide",
    slug: "/downloads/global-dog-owner-starter-guide",
    description: "A free guide to choosing a dog, preparing the home, budgeting, setting a routine and planning travel or relocation.",
    relatedHref: "/academy/first-time-dog-owner-guide",
    relatedLabel: "First-Time Dog Owner Guide",
    filename: "dog-haven-group-global-dog-owner-starter-guide.pdf",
    image: "/images/doghavengroup/care-guides/dog-owner-starter-guide-cover.webp",
    pageCount: 22,
  },
  {
    title: "Moving Abroad With a Dog Checklist",
    slug: "/downloads/moving-abroad-with-a-dog-checklist",
    description: "Download a free fillable dog relocation checklist for permits and certificates, transport, collection and the first week abroad.",
    relatedHref: "/global-travel/relocation",
    relatedLabel: "Open the Dog Relocation Centre",
    filename: "dog-haven-group-moving-abroad-with-a-dog-checklist.pdf",
    image: "/images/doghavengroup/downloads/moving-abroad-with-a-dog-checklist-preview.webp",
    pageCount: 2,
    topics: [
      { title: "Build the move plan", text: "Put the origin, transit point and destination on one sheet. Keep separate notes for each authority and record the date you checked the requirements. Use the transport fields to record the operating carrier, dog booking reference and handover responsibilities." },
      { title: "Plan for arrival and the first week", text: "Set out the collection address, vehicle and first dog-friendly accommodation. Give anyone helping you a clear meeting point and backup contact. Add a short list of settling-in tasks and note which ones depend on your arrival date." },
    ],
  },
  {
    title: "International Dog Travel Planner",
    slug: "/downloads/international-dog-travel-planner",
    description: "Download a free fillable dog travel planner PDF to organise outward and return itineraries, certificates, carrier acceptance and backup plans.",
    relatedHref: "/global-travel/dog-passport-planner",
    relatedLabel: "Open the Dog Passport Planner",
    filename: "dog-haven-group-international-dog-travel-planner.pdf",
    image: "/images/doghavengroup/downloads/international-dog-travel-planner-preview.webp",
    pageCount: 2,
    topics: [
      { title: "Record transport and document details together", text: "List the outward route and the date you enter your destination. Record the form your authority accepts and where it comes from, then note any official endorsement and the operating carrier’s written acceptance. Check which documents each handler needs." },
      { title: "Prepare for the return before departure", text: "Use the second page to record the return route, any paperwork appointments and where you will keep copies. Choose an overnight or rerouting option in advance. If your dates change, check whether the certificate, treatment or pet booking needs to change with them." },
    ],
  },
  {
    title: "Dog Cost Planning Workbook",
    slug: "/downloads/dog-cost-planning-workbook",
    description: "Download a free fillable dog budget worksheet for monthly costs, first-year expenses, boarding and an emergency reserve.",
    relatedHref: "/lab/global-dog-cost-calculator",
    relatedLabel: "Open the Dog Cost Calculator",
    filename: "dog-haven-group-dog-cost-planning-workbook.pdf",
    image: "/images/doghavengroup/downloads/dog-cost-planning-workbook-preview.webp",
    pageCount: 2,
    topics: [
      { title: "Work out the costs you expect each month", text: "Use one currency and enter current prices for food, supplies, preventive care and any walking, daycare or training arrangements. Keep a note of the date and whether a quote is weekly, monthly or annual so you can convert it consistently." },
      { title: "Budget for purchases, occasional care and emergencies", text: "List adoption and equipment separately from recurring expenses. Allow for boarding, replacements and your chosen emergency reserve. Avoid double counting if a service or purchase is already included in another quote. Record the next figure you need to confirm." },
    ],
  },
  {
    title: "Puppy First Month Planner",
    slug: "/downloads/puppy-first-month-planner",
    description: "Download a free fillable puppy planner for collection day, the first three days, rest and feeding routines, and household responsibilities.",
    relatedHref: "/academy/puppy-planning",
    relatedLabel: "Read the Puppy Planning Guide",
    filename: "dog-haven-group-puppy-first-month-planner.pdf",
    image: "/images/doghavengroup/downloads/puppy-first-month-planner-preview.webp",
    pageCount: 2,
    topics: [
      { title: "Make a plan for collection and the first evening", text: "Record how you will travel home, which food and care instructions come with your puppy and where it can settle. Decide who will handle the first meals, regular breaks and vet registration. Write the plan where everyone in the household can see it." },
      { title: "Review how your household settles into the routine", text: "Use the second page to track what is working and adjust one thing at a time. Record questions to ask a veterinarian or trainer, and use their advice when planning appropriate socialisation and exploration for your individual puppy." },
    ],
  },
  {
    title: "Dog Sitter Care Sheet",
    slug: "/downloads/dog-sitter-care-sheet",
    description: "Download a free fillable dog sitter instructions PDF for meals, walking, house routines, contacts and emergency arrangements.",
    relatedHref: "/guides/dog-sitter-instructions-template",
    relatedLabel: "Use the Online Dog Sitter Template",
    filename: "dog-haven-group-dog-sitter-care-sheet.pdf",
    image: "/images/doghavengroup/downloads/dog-sitter-care-sheet-preview.webp",
    pageCount: 2,
    topics: [
      { title: "Write down the routine the sitter will follow", text: "Give the times, amounts and supplies for meals, describe a familiar walking route, and say where the dog sleeps. Walk through door and gate arrangements before you leave and describe situations the sitter should handle carefully." },
      { title: "Give the sitter contacts and a backup plan", text: "Put veterinary contacts and the backup person in one place, along with instructions for reaching you. Keep the sheet private and leave access codes off it. If the dog has prescribed care, show where the vet’s current written instructions are kept." },
    ],
  },
];
