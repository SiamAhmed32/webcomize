export type Service = { id: string; name: string; line: string; items: string[]; fit: string };

export const services: Service[] = [
  {
    id: "websites",
    name: "Websites",
    line: "A site that answers the customer before they have to ask.",
    items: [
      "Company and service websites",
      "Property, school and restaurant sites",
      "Landing pages for launches",
      "Redesigns of slow or dated sites"
    ],
    fit: "Good for businesses people look up before they call."
  },
  {
    id: "shops",
    name: "Online shops",
    line: "Customers see the price, pick the size and pay. You pack.",
    items: [
      "Catalogue, search and filters",
      "Card, mobile wallet and cash on delivery",
      "Stock and delivery in one place",
      "Dealer portals with their own prices"
    ],
    fit: "Good for Facebook sellers, retailers and wholesalers."
  },
  {
    id: "software",
    name: "Custom software",
    line: "The way your team already works, minus the retyping.",
    items: [
      "CRM, orders and inventory",
      "Approvals, tasks and field work",
      "Customer and supplier portals",
      "Reports the owner can read in a minute"
    ],
    fit: "Good for teams held together by spreadsheets and group chats."
  },
  {
    id: "mobile",
    name: "Mobile apps",
    line: "For the people who are never at a desk.",
    items: [
      "Site, kitchen and delivery staff",
      "Customer ordering and tracking",
      "Parent and student apps",
      "iPhone and Android from one build"
    ],
    fit: "Good for work that happens standing up."
  },
  {
    id: "ai",
    name: "AI and automation",
    line: "It answers, sorts and drafts. A person approves what matters.",
    items: [
      "WhatsApp, Messenger and email in one inbox",
      "Voice agents for bookings and reminders",
      "Documents turned into records",
      "Assistants that know your own data"
    ],
    fit: "Good for the same task done forty times a week."
  },
  {
    id: "rescue",
    name: "Fixing what you have",
    line: "Your old system may only need a better front door.",
    items: [
      "New screens on old software",
      "Systems connected so they share data",
      "Slow or broken steps repaired",
      "Care after launch"
    ],
    fit: "Good for software your team works around."
  }
];
