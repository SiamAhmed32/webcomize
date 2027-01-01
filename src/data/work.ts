export type Work = {
  id: string; name: string; kind: string; field: string; color: string; title: string; text: string; problem: string;
  users: string[]; before: string[]; after: string[]; choices: string[];
  url?: string; host?: string; shot?: string; phone?: string; look?: "tri" | "bleed"; img?: string; scene?: SceneId; tech?: string[];
};
export type SceneId = "build" | "dental" | "dealer" | "mobile" | "ai" | "rescue";
export type SmallProject = { name: string; url: string; field: string; shot: string; text: string };

/** Live products. Facts come from the founder's portfolio and the live sites. */
export const liveWork: Work[] = [
  {
    id: "coastal",
    name: "Coastal Water Technologies",
    url: "https://www.coastalwatertechnologies.com/",
    host: "coastalwatertechnologies.com",
    kind: "Founder’s work",
    field: "Wholesale, USA",
    color: "#123f6d",
    shot: "site-coastal",
    phone: "phone-coastal",
    title: "10,000 products. The right pump in a few taps.",
    text: "A wholesale store for water treatment professionals, with a product finder, order tracking and contractor rewards.",
    problem: "A contractor on a job needs one exact fitting out of more than ten thousand products. If finding it takes too long, they pick up the phone, or buy it from someone else.",
    users: [
      "Licensed contractors",
      "Trade buyers",
      "Sales and support",
      "Warehouse"
    ],
    before: [
      "Search a long catalogue",
      "Not sure it fits",
      "Call to check",
      "Wait for an answer"
    ],
    after: [
      "Use the product finder",
      "Drill down by category",
      "Add to cart and order",
      "Track it online"
    ],
    choices: [
      "Categories go several levels deep, so buyers can browse the way they think.",
      "Pages remember what they have already loaded, so a huge catalogue still feels light.",
      "Order status sits at the top of every page."
    ],
    tech: [
      "nextdotjs",
      "typescript",
      "nodedotjs",
      "mongodb"
    ]
  },
  {
    id: "erp",
    name: "Textile ERP",
    host: "Orders",
    kind: "Founder’s work",
    field: "Manufacturing",
    color: "#171c4d",
    shot: "site-erp",
    title: "One order, one screen, from buyer to bank.",
    text: "Orders, invoices, letters of credit, suppliers and accounts for a textile business, with a role for each person.",
    problem: "A textile order touches the buyer, the supplier, the bank and the accounts team. When each of them keeps a separate file, nobody can say which paper is missing until the shipment is late.",
    users: [
      "Merchandisers",
      "Commercial team",
      "Accounts",
      "Management"
    ],
    before: [
      "Order kept in one file",
      "Invoice kept in another",
      "Bank papers in a folder",
      "Ask around for the status"
    ],
    after: [
      "Create the order once",
      "Raise the invoice from it",
      "Tick off each bank document",
      "Everyone sees what is missing"
    ],
    choices: [
      "A tick or a cross shows which documents an order still needs.",
      "People only open the parts their role allows.",
      "Every invoice leads back to its order."
    ],
    tech: [
      "nextdotjs",
      "typescript",
      "postgresql",
      "prisma"
    ]
  },
  {
    id: "broad",
    name: "Broad Academy",
    url: "https://broadacademybd.com/",
    host: "broadacademybd.com",
    kind: "Founder’s work",
    field: "Online education",
    color: "#0d4aa8",
    look: "tri",
    shot: "site-broad",
    phone: "phone-broad",
    title: "Thirty-seven courses. One thumb.",
    text: "Students find their class, see the fee and enrol from a phone. Parents book a counselling session in the same place.",
    problem: "A coaching centre runs courses for class seven up to HSC. On social media every batch is a separate poster, so each parent asks the same three things: which class, how much, and how do I join.",
    users: [
      "Students",
      "Parents",
      "Teachers",
      "Office team"
    ],
    before: [
      "Find the right poster",
      "Ask for the fee",
      "Send a payment message",
      "Wait to be added"
    ],
    after: [
      "Pick the class",
      "See the fee and the discount",
      "Enrol online",
      "Open the dashboard"
    ],
    choices: [
      "On a phone it behaves like an app, with the main actions under the thumb.",
      "Free classes come first, so a student can try before paying.",
      "Counselling for parents has its own page."
    ]
  },
  {
    id: "sannai",
    name: "Sannai Technology",
    url: "https://www.sannai.com.bd/",
    host: "sannai.com.bd",
    kind: "Founder’s work",
    field: "Mobile accessories",
    color: "#a83c00",
    shot: "site-sannai",
    phone: "phone-sannai",
    title: "Flash deals for shoppers. A side door for dealers.",
    text: "The storefront of a Bangladeshi accessories brand: deals, new arrivals, checkout, two languages and a dealer portal.",
    problem: "An accessories brand sells to people buying one cable and to shops buying a hundred. Both arrive at the same website and expect it to be made for them.",
    users: [
      "Shoppers",
      "Dealers",
      "Store staff",
      "Support"
    ],
    before: [
      "See an offer online",
      "Ask if it is real",
      "Find a shop that has it",
      "Dealers call separately"
    ],
    after: [
      "Open the deal",
      "Read it in Bangla or English",
      "Order or find a store",
      "Dealers use their own portal"
    ],
    choices: [
      "Offers lead the page, because offers bring people in.",
      "Cart and total stay visible while browsing.",
      "Live chat is one tap away on every screen."
    ],
    tech: [
      "nextdotjs",
      "typescript",
      "react",
      "tailwindcss"
    ],
    look: "tri"
  },
  {
    id: "lso",
    name: "LSO Bar Exam",
    url: "https://lso-bar-exam.vercel.app/",
    host: "lso-bar-exam.vercel.app",
    kind: "Founder’s work",
    field: "Education, Canada",
    color: "#5f0018",
    shot: "site-lso",
    phone: "phone-lso",
    title: "Hour four of the exam. The Wi-Fi drops. Nothing is lost.",
    text: "Timed practice exams for future Ontario lawyers, with progress saved as they go and an explanation for every answer.",
    problem: "A practice exam runs for four and a half hours. If the browser closes in the fourth hour and the answers are gone, the student does not come back.",
    users: [
      "Law students",
      "Tutors",
      "Administrators"
    ],
    before: [
      "Print a practice set",
      "Time it on a phone",
      "Mark it by hand",
      "Guess why an answer was wrong"
    ],
    after: [
      "Buy a practice set",
      "Sit it against the real clock",
      "Progress saves by itself",
      "Read why each answer is right"
    ],
    choices: [
      "Answers save automatically, all the way through.",
      "The timing follows the real exam.",
      "Payment opens the exam set straight away."
    ],
    tech: [
      "nextdotjs",
      "nodedotjs",
      "postgresql",
      "stripe"
    ]
  },
  {
    id: "akashbari",
    name: "Akashbari Holidays",
    url: "https://www.akashbariholidays.com/",
    host: "akashbariholidays.com",
    kind: "Founder’s work",
    field: "Travel",
    color: "#2f5a1c",
    shot: "site-akashbari",
    phone: "phone-akashbari",
    title: "New package today. On the website today.",
    text: "A travel agency site where the office team adds destinations, packages and photos without calling a developer.",
    problem: "Travel prices and packages change all the time. If every change has to wait for a developer, the website is always advertising last month.",
    users: [
      "Travellers",
      "Sales team",
      "Office staff"
    ],
    before: [
      "Design a poster",
      "Post it on social media",
      "Answer the same questions",
      "Website stays out of date"
    ],
    after: [
      "Staff add the package",
      "It appears under its destination",
      "Travellers compare and ask",
      "Staff change it any time"
    ],
    choices: [
      "Destinations are organised the way people plan a trip.",
      "The editor uses plain words, not technical ones.",
      "Staff own the content after handover."
    ],
    tech: [
      "nextdotjs",
      "nodedotjs",
      "mongodb",
      "tailwindcss"
    ]
  },
  {
    id: "sage",
    name: "Sage Academy",
    url: "https://sageacademybd.com/",
    host: "sageacademybd.com",
    kind: "Founder’s work",
    field: "Coaching centre",
    color: "#5a0d14",
    shot: "site-sage",
    phone: "phone-sage",
    title: "Two free classes first. Then decide.",
    text: "A Banasree coaching centre shows its real classrooms, its batches and its teachers, all in Bangla.",
    problem: "Choosing a coaching centre is a matter of trust. Parents want to see the room, the teachers and the routine before they pay, and most centres only offer a phone number.",
    users: [
      "Parents",
      "Students",
      "Admissions desk"
    ],
    before: [
      "Hear a name from a neighbour",
      "Call for details",
      "Visit to see the place",
      "Decide on the spot"
    ],
    after: [
      "See the real classrooms",
      "Compare batches by class",
      "Book two free classes",
      "Apply when ready"
    ],
    choices: [
      "Bangla first, because that is how families talk about school.",
      "Photos of the real rooms, not stock pictures.",
      "The free class is the main button, ahead of admission."
    ],
    tech: [
      "nextdotjs",
      "typescript",
      "tailwindcss"
    ]
  },
  {
    id: "sinamm",
    name: "SINAMM Engineering",
    url: "https://www.sinammengineering.com/",
    host: "sinammengineering.com",
    kind: "Founder’s work",
    field: "Construction",
    color: "#152c74",
    shot: "site-sinamm",
    phone: "phone-sinamm",
    title: "Before they invite you to bid, they look you up.",
    text: "An engineering firm’s projects, machinery, certificates and safety record, easy to find and easy to update.",
    problem: "Large clients check an engineering firm before they call. They want to see finished projects, equipment and safety records. A brochure in somebody’s inbox does not help.",
    users: [
      "Project owners",
      "Procurement teams",
      "Partners",
      "Job applicants"
    ],
    before: [
      "Ask for a company profile",
      "Receive a large PDF",
      "Ask for certificates",
      "Wait for photos"
    ],
    after: [
      "Filter projects by type",
      "See the machinery list",
      "Open the certificates",
      "Get in touch"
    ],
    choices: [
      "Projects can be filtered, because a power client does not want to see bridges.",
      "Safety has its own section, with real site photos.",
      "The team updates projects and media themselves."
    ],
    tech: [
      "nextdotjs",
      "typescript",
      "nodedotjs",
      "mongodb"
    ],
    look: "bleed"
  }
];

/** Design concepts and anonymised systems from earlier roles. */
export const concepts: Work[] = [
  {
    id: "dineflow",
    name: "DineFlow",
    kind: "Design concept",
    field: "Restaurants",
    color: "#3b1492",
    img: "work-dineflow",
    title: "Friday night, and nobody is shouting orders.",
    text: "Dine-in, takeaway and delivery land on one screen, with tables, stock and staff beside them.",
    problem: "On a busy night a restaurant takes orders at the table, on the phone and from delivery apps. Each one reaches the kitchen a different way, so the kitchen hears about changes last.",
    users: [
      "Owner or manager",
      "Waiting staff",
      "Kitchen",
      "Guests ordering by QR code"
    ],
    before: [
      "Order written on paper",
      "Carried to the kitchen",
      "Change shouted across the room",
      "Totals counted after closing"
    ],
    after: [
      "Order entered once",
      "Kitchen sees it straight away",
      "Change shows on the same ticket",
      "Totals are ready at closing"
    ],
    choices: [
      "The first screen answers one question: how is today going?",
      "Order status uses words as well as colour, so it reads across a kitchen.",
      "Staff see orders. Only the manager sees money."
    ]
  },
  {
    id: "elan",
    name: "Élan",
    kind: "Design concept",
    field: "Fashion retail",
    color: "#461523",
    img: "work-elan",
    title: "The boutique, open at midnight.",
    text: "A shopping app that feels as calm as the store, and gets to checkout in a few taps.",
    problem: "A fashion label looks beautiful in the shop and in its photographs. Then the customer reaches a crowded product grid and the feeling is gone.",
    users: [
      "Shoppers",
      "Store team",
      "Stock and delivery team"
    ],
    before: [
      "See a post",
      "Ask for the price",
      "Wait for a reply",
      "Lose interest"
    ],
    after: [
      "See a post",
      "Open the piece",
      "Choose the size",
      "Pay and track it"
    ],
    choices: [
      "Large pictures, few words, one action per screen.",
      "Saved pieces stay saved, so a customer can decide tomorrow.",
      "Price and stock are shown before anyone has to ask."
    ]
  },
  {
    id: "form-finish",
    name: "Form & Finish",
    kind: "Design concept",
    field: "Grooming and services",
    color: "#1d4250",
    img: "work-form-finish",
    title: "Booked before they close the tab.",
    text: "A barber site that shows the work, the price and the next free chair without a phone call.",
    problem: "Most service websites say “contact us for details”. The visitor wanted three things: how good is it, what does it cost, and can I come on Saturday.",
    users: [
      "New clients",
      "Regulars",
      "Front desk"
    ],
    before: [
      "Search for a barber",
      "Look for prices",
      "Call during opening hours",
      "Hope somebody answers"
    ],
    after: [
      "See the work",
      "Compare three clear prices",
      "Pick a chair and a time",
      "Get a reminder"
    ],
    choices: [
      "Prices sit on the home page.",
      "The booking button stays in reach on a phone.",
      "Questions are answered above the footer, before they become calls."
    ]
  },
  {
    id: "construction",
    name: "Construction platform",
    kind: "Founder experience",
    field: "Home building",
    color: "#0755b8",
    scene: "build",
    title: "The right tile, on the right wall, the first time.",
    text: "The homeowner chooses, the office confirms, and the site supervisor sees exactly what to install.",
    problem: "A new home involves hundreds of choices. When they live in email, calls and chat groups, the wrong tile goes on the wall and somebody pays to take it off.",
    users: [
      "Homeowner",
      "Office team",
      "Site supervisor"
    ],
    before: [
      "Choice sent in a chat",
      "Someone updates a spreadsheet",
      "The site hears about it later",
      "Rework"
    ],
    after: [
      "Choice made in the portal",
      "Office approves the cost",
      "Supervisor sees it by room",
      "Everyone has the same record"
    ],
    choices: [
      "Each role gets its own view of the same job.",
      "Cost changes need approval before they reach the site.",
      "The site view works one-handed on a phone."
    ]
  },
  {
    id: "dental",
    name: "Dental lab workflow",
    kind: "Founder experience",
    field: "Healthcare",
    color: "#075a66",
    scene: "dental",
    title: "“Where is my crown?” answered without a call.",
    text: "Clinics send the case and the scan. The lab moves it through production, and both sides see where it is.",
    problem: "A clinic sends a case to the lab, then rings to ask about it. The lab stops work to go and look. Neither side has done anything wrong.",
    users: [
      "Dentists and clinic staff",
      "Lab intake",
      "Technicians",
      "Quality check and dispatch"
    ],
    before: [
      "Case form on paper",
      "Scan sent separately",
      "Clinic calls for an update",
      "Technician stops to look"
    ],
    after: [
      "Case and scan sent together",
      "Lab accepts or asks a question",
      "Each stage is marked as it ends",
      "Clinic sees it live"
    ],
    choices: [
      "A case cannot be accepted with details missing.",
      "Quality check is its own step, with a name against it.",
      "Patient details are limited to the people who need them."
    ]
  },
  {
    id: "wholesale",
    name: "Dealer ordering portal",
    kind: "Founder experience",
    field: "Wholesale and distribution",
    color: "#082b78",
    scene: "dealer",
    title: "Dealers reorder at midnight. Nobody’s phone rings.",
    text: "Approved buyers see their own prices and live stock, and repeat last month’s order in one step.",
    problem: "A dealer who buys the same thirty items every month still has to call a salesperson, ask for the list, check the price and wait for a callback.",
    users: [
      "Dealers",
      "Sales team",
      "Warehouse",
      "Accounts"
    ],
    before: [
      "Call the sales rep",
      "Ask for the latest list",
      "Send a photo of the order",
      "Wait for confirmation"
    ],
    after: [
      "Sign in",
      "See own prices and stock",
      "Repeat or change an order",
      "Track the delivery"
    ],
    choices: [
      "Each dealer sees only their own prices.",
      "Repeat order is the first button, because it is the common job.",
      "Sales reps keep the relationship and lose the retyping."
    ]
  }
];

export const allWork: Work[] = [...liveWork, ...concepts];
export const getWork = (id: string) => allWork.find((w) => w.id === id);

/** Smaller live projects that link straight to the site. */
export const smallProjects: SmallProject[] = [
  {
    name: "Like Telecom",
    url: "https://liketelecom.com.bd/",
    field: "Phones and gadgets",
    shot: "site-like",
    text: "Phones, offers, store locations and order tracking in one shop."
  },
  {
    name: "Super Media Bros",
    url: "https://supermediabros.co.uk/",
    field: "Live auctions, UK",
    shot: "site-super",
    text: "Bids appear live for everyone in the room, wherever the room is."
  },
  {
    name: "ClosetBD",
    url: "https://closetbd.com/",
    field: "Fashion",
    shot: "site-closet",
    text: "Catalogue, discounts, orders and stock for a modest wear label."
  }
];
