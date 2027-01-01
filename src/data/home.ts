export const messages: [question: string, product: string, status: string][] = [
  [
    "Price?",
    "Linen panjabi, M",
    "Paid by bKash"
  ],
  [
    "Is this available?",
    "Leather wallet",
    "Packed"
  ],
  [
    "Inbox me the price",
    "Desk lamp, brass",
    "Paid by card"
  ],
  [
    "Do you have it in black?",
    "Hoodie, black, L",
    "Out for delivery"
  ],
  [
    "Delivery to Chattogram?",
    "Tea set, 6 pieces",
    "Cash on delivery"
  ],
  [
    "Hello?",
    "Phone case, clear",
    "Packed"
  ],
  [
    "Size L hobe?",
    "Denim shirt, L",
    "Paid by bKash"
  ],
  [
    "What is the last price?",
    "Table clock",
    "Delivered"
  ],
  [
    "Where is my order??",
    "Running shoes, 42",
    "Arrives today"
  ],
  [
    "Hello???",
    "Canvas backpack",
    "Paid by card"
  ],
  [
    "When will you restock?",
    "Water bottle, steel",
    "Back in stock"
  ],
  [
    "Can I pay on delivery?",
    "Bedsheet, king",
    "Cash on delivery"
  ]
];

/** `work` is the project shown as the example for that trade. */
export const industries: { id: string; name: string; say: string; does: string; work: string }[] = [
  {
    id: "wholesale",
    name: "Wholesale and retail",
    say: "Your best dealer should never wait for a callback.",
    does: "Ordering portals, stock, dealer prices, delivery",
    work: "coastal"
  },
  {
    id: "construction",
    name: "Construction and property",
    say: "One wrong tile costs more than the software.",
    does: "Selections, approvals, site diaries, property websites",
    work: "construction"
  },
  {
    id: "services",
    name: "Professional and field services",
    say: "The job is done. The paperwork is still in the van.",
    does: "Bookings, job sheets, invoices, reminders",
    work: "form-finish"
  },
  {
    id: "commerce",
    name: "Social commerce",
    say: "“Price?” is a sale that has started. Finish it.",
    does: "Shops, payments, order tracking, message automation",
    work: "sannai"
  },
  {
    id: "education",
    name: "Schools and training",
    say: "Parents want one place to look, not five.",
    does: "Attendance, results, notices, parent apps",
    work: "broad"
  },
  {
    id: "health",
    name: "Clinics and dental labs",
    say: "The front desk is not a tracking system.",
    does: "Case tracking, appointments, records, reminders",
    work: "dental"
  },
  {
    id: "hospitality",
    name: "Restaurants and events",
    say: "The kitchen should hear it first, not last.",
    does: "QR menus, kitchen screens, bookings, enquiries",
    work: "dineflow"
  }
];

export const meetings: { name: string; len: string; who: string; get: string; out: string }[] = [
  {
    name: "First call",
    len: "30 minutes",
    who: "You and our analyst",
    get: "You talk about your week. We tell you honestly whether software would help.",
    out: "A yes, a no, or a cheaper idea"
  },
  {
    name: "Workflow session",
    len: "Half a day",
    who: "The people who do the work",
    get: "We follow one real job from start to finish and write down every handover.",
    out: "A map of how it works today"
  },
  {
    name: "Prototype review",
    len: "1 hour",
    who: "You, our designer, one daily user",
    get: "You click through the screens before anything is built. Changing your mind is cheap here.",
    out: "Agreed screens, scope and price"
  },
  {
    name: "Weekly demo",
    len: "30 minutes",
    who: "You and the build team",
    get: "You see working software, not a status report. You say what is wrong while it is easy to fix.",
    out: "Something new you can use"
  },
  {
    name: "Handover",
    len: "2 hours",
    who: "Your whole team",
    get: "Everyone does their own job in the new system once, with us in the room.",
    out: "A live system and a support plan"
  }
];

/** Roles on a project. Add real names and photographs when they are ready. */
export const roles: { role: string; note: string }[] = [
  {
    role: "Founder and engineer",
    note: "Starts with how the work gets done, then the code."
  },
  {
    role: "Lead product designer",
    note: "Removes one button from every screen."
  },
  {
    role: "Engineering lead",
    note: "Asks what happens when the internet drops."
  },
  {
    role: "Business analyst",
    note: "Sits with your team before anyone opens a laptop."
  },
  {
    role: "Backend engineer",
    note: "Makes sure two people cannot sell the last item."
  },
  {
    role: "Frontend engineer",
    note: "Tests on the slowest phone in the office."
  },
  {
    role: "AI and automation engineer",
    note: "Teaches the assistant when to stay quiet."
  },
  {
    role: "Quality engineer",
    note: "Types a name into the phone number field."
  },
  {
    role: "Mobile engineer",
    note: "Builds for thumbs, gloves and bright sun."
  },
  {
    role: "Project coordinator",
    note: "You will always know what is next."
  },
  {
    role: "Cloud and security engineer",
    note: "Likes boring launches."
  },
  {
    role: "Content and search",
    note: "Writes the way your customers ask."
  }
];

export const faqs: [question: string, answer: string][] = [
  [
    "What does Webcomize do?",
    "Webcomize designs and builds websites, online shops, custom business software, mobile apps and AI automation. We start with how your business works today, find where time or orders are being lost, and build around that."
  ],
  [
    "How much does a website or custom system cost?",
    "It depends on how many people use it, what it has to do and what it connects to. A company website and a multi-branch order system are very different jobs. After the first conversations you get a written scope with a price, before any build work starts."
  ],
  [
    "How long does a project take?",
    "A focused website is quicker than an operations platform. We split larger projects into releases, and each release finishes one complete job, such as taking an order from start to delivery, so your team can use it early."
  ],
  [
    "Do I need custom software or a ready-made tool?",
    "If a ready-made tool fits how you work, use it. Custom software makes sense when your process is what makes you different, when you pay for several tools that do not talk to each other, or when your team keeps working around the software you have."
  ],
  [
    "Can you connect WhatsApp, Messenger and email in one place?",
    "Yes, where the provider allows it. Messages can appear in one inbox, linked to the customer and their orders. WhatsApp and Messenger have their own rules, approvals and charges, and we check these with you before promising a feature."
  ],
  [
    "Will the AI talk to my customers without me?",
    "Only where you decide it should. Routine questions can be answered from information you approve. Refunds, complaints, price changes and anything uncertain go to a person."
  ],
  [
    "Can you improve software we already use?",
    "Yes. We can redesign confusing screens, repair slow or unreliable steps, connect systems and add features. We review the existing system first and tell you if rebuilding would cost less than repairing."
  ],
  [
    "Do you work with clients outside Bangladesh?",
    "Yes. We are based in Bangladesh and take on projects from the USA, the UK, Europe and Australia as well as at home. Meetings are online and arranged around your working day."
  ],
  [
    "Can you build for our agency’s clients?",
    "Yes. We can work behind design, marketing and branding agencies. You keep the client relationship and we handle the agreed engineering, under confidentiality if you need it."
  ],
  [
    "What happens after launch?",
    "We hand over, train your team and agree a support plan. It can cover fixes, monitoring and improvements, because the best ideas usually arrive once people are using the system."
  ]
];
