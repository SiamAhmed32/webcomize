import { articles as first, type Article } from "./articles";

/** A blank line inside a section's text starts a new paragraph. */
const more: Article[] = [
  {
    id: "price",
    slug: "what-decides-the-price-of-a-custom-system",
    tag: "Custom software",
    mins: 3,
    title: "What decides the price of a custom system?",
    lead: "The number of screens matters less than you think. The number of rules, roles and connections matters more.",
    body: [
      [
        "Count the people, then count their jobs",
        "Ten people who all do the same thing need one set of screens. Three people who do three different things need three sets, plus rules about who may see what. A price a dealer sees, a cost only the owner sees and a discount only the manager can approve are all small decisions that somebody has to design, build and test.\n\nBefore you ask for a quote, write down each role and the one thing it does most often. That list explains more of the price than any list of features."
      ],
      [
        "Rules cost more than pages",
        "“Take an order” sounds simple. Then the exceptions arrive. What if half the stock is missing? What if the customer paid too little? What if the order changes after it is packed? Every answer is a rule, and rules are where most of the thinking goes.\n\nYou can lower the price here without losing much. Decide which exceptions the system must handle and which ones a person can sort out by hand. Something that happens twice a year rarely deserves its own screen."
      ],
      [
        "Every connection is its own small project",
        "A payment provider, a courier, an accounting package, a messaging app. Each has its own documents, its own approval process and its own bad days. Connecting to one is work, and so is deciding what happens when it stops answering.\n\nAsk which connections are needed on the first day. If someone can copy a daily total into the accounts for a few months, that connection can wait for the second release."
      ],
      [
        "Old data is heavier than it looks",
        "Moving years of records out of spreadsheets means finding the duplicates, the missing phone numbers and the three spellings of the same customer. Somebody has to decide which version is right, and that somebody is usually on your side.\n\nThink about what you will really open again. Current customers, current stock and unpaid invoices often need to move. Older records can stay in the file, where you can still search them."
      ],
      [
        "Failure has a price too",
        "A tool that three office staff use can be down for an hour and nobody outside will notice. A shop that takes payments at night cannot. Backups, monitoring, access control and testing on slow phones do not show up in a demo, so they are easy to leave out of a cheap quote.\n\nAsk what is included. If two quotes are far apart, this is often where the difference is hiding."
      ],
      [
        "How to get a price you can trust",
        "Be careful with an exact figure given before anyone has asked how you work. It is either padded to be safe or it will grow later.\n\nA fair order looks like this. First a conversation about the problem. Then someone follows one real job from start to finish and writes down every step. Then you look at screens you can click, before anything is built. By then both sides know what is being made, and the price can be written next to a scope."
      ],
      [
        "Ways to spend less without regretting it",
        "Build one complete job first, such as taking an order from the first message to the delivery, and leave the rest. Use a ready-made tool for anything that is ordinary in your trade. Keep a few steps by hand until you are sure they are worth automating. Give one person on your team the authority to decide, because waiting for answers costs money on both sides.\n\nThen ask about the years after launch: who fixes it, what the running costs are and who owns the code. The first invoice is only part of what a system costs."
      ]
    ]
  },
  {
    id: "sheet",
    slug: "spreadsheet-or-software-how-to-tell",
    tag: "Choosing tools",
    mins: 3,
    title: "Spreadsheet or software? How to tell.",
    lead: "Keep the spreadsheet while one person owns it. Move when several people depend on it being right.",
    body: [
      [
        "A spreadsheet is a good tool",
        "It is quick to start, easy to change and everybody has seen one. For a price list, a budget or a plan that one or two people look after, it is hard to beat. Nobody should sell you software to replace a sheet that works.\n\nThe trouble starts when a sheet that was made to calculate something slowly becomes the place where the business is run. Nobody decides this. It happens one extra column at a time."
      ],
      [
        "Signs that the sheet is fine",
        "One person updates it and everyone knows who. If it disappeared for a day, work would carry on. A mistake would be spotted quickly and would not cost much. You open it a few times a week and close it again.\n\nIf that sounds like yours, keep it. Lock the cells with formulas, keep a copy somewhere safe and spend the money on something else."
      ],
      [
        "Signs that you have outgrown it",
        "There are two versions and people argue about which one is current. Someone types an order into the sheet that a customer already typed into a message. A formula broke last month and nobody noticed until the totals looked strange. New staff need a long explanation before they can touch it. People ring the office to ask what the sheet says.\n\nOne of these is a nuisance. Several together mean your team is doing the job a system should do, with memory and phone calls."
      ],
      [
        "Ask who should not see it",
        "A spreadsheet is mostly all or nothing. If a person can open the file, they can usually see your margins, your customers’ numbers and everyone else’s work. That is acceptable for a partner. It is less comfortable for a new starter, a driver or a dealer.\n\nThe day you want different people to see different parts is a clear sign. Hiding columns is not the same as protecting them."
      ],
      [
        "Try the steps in between",
        "Software is not the only next move. A shared online sheet solves the two-versions problem. A simple form in front of the sheet stops people typing dates in five different ways. Splitting one enormous file into a few small ones, each with an owner, can buy you another year.\n\nIf your process is ordinary for your trade, look at ready-made tools next. Accounting, bookings and payroll are well served. You will have to change a few habits to fit the tool, and that is often a fair exchange."
      ],
      [
        "When custom software makes sense",
        "Three situations come up again and again. Your way of working is the reason customers choose you, and no ready-made tool allows it. You pay for several tools that do not talk to each other, so a person carries information between them. Or you bought a system and your team quietly went back to the spreadsheet.\n\nThe last one deserves attention. Before replacing anything, ask what the sheet lets them do that the system does not. The answer may be one missing screen."
      ],
      [
        "A test you can do this week",
        "Pick one real order or one real job. Follow it from the first message to the final payment and write down every time somebody types something that was already typed somewhere else. Add every time somebody has to ask another person where things stand.\n\nIf the list is short, stay where you are. If it fills a page, you have the first draft of what the new system should do, whoever builds it."
      ]
    ]
  },
  {
    id: "whatsapp",
    slug: "how-to-connect-whatsapp-to-your-orders",
    tag: "Automation",
    mins: 3,
    title: "How to connect WhatsApp to your orders.",
    lead: "It can be done properly, through Meta’s official platform. It comes with approvals, rules and charges that nobody can skip for you.",
    body: [
      [
        "What “connected” should mean",
        "Today a customer writes, somebody reads it and somebody types it again into a sheet or a notebook. Connected means the message, the customer and the order live in the same place. You open a conversation and see what they bought last time. You open an order and see what was promised.\n\nThat is the useful part. A robot that answers everything is optional, and it is rarely the first thing to build."
      ],
      [
        "The app on your phone is not the same thing",
        "The free WhatsApp Business app is made for a person with a phone. It has quick replies, labels and a small catalogue, and for a small shop that may be enough.\n\nTo link messages to your own system, a business uses the WhatsApp Business Platform, which Meta runs for this purpose. It works through a connection between systems, so your team reads and replies in a shared inbox or inside your order screen. Before you move a number across, ask what will change on the phone that uses it today."
      ],
      [
        "Meta decides some of this",
        "This is where honest advice matters. Meta can ask a business to verify itself. It reviews the message templates that you want to send first. It has rules about when you may write to a customer and what you may write about. It charges for some messages, and those charges can change.\n\nWe leave out figures on purpose. Check the current prices and rules on Meta’s own pages before you plan a budget. Be careful with anyone who promises approval by a certain day, because the decision is not theirs."
      ],
      [
        "Avoid the shortcuts",
        "There are tools that control an ordinary WhatsApp account in ways Meta does not support. They are easy to set up. They also put your number at risk, and for many businesses that number is the shop.\n\nIf the number is printed on your packaging and saved in your customers’ phones, use the official route. Losing it would cost far more than doing this properly."
      ],
      [
        "Start with the messages you send every day",
        "Order received. Payment received. Packed. Out for delivery. These are short, expected and welcome, and each one answers a question before it is asked. They are a good first release because they need no clever software, only an order status that somebody keeps up to date.\n\nThat condition is worth repeating. If the status in your system is wrong, automatic messages will tell customers the wrong thing, faster than before."
      ],
      [
        "Where a person should stay in charge",
        "Prices for regular buyers, refunds, complaints and anything with feeling in it belong to your team. An assistant can answer stock and delivery questions from information you have approved, and it can prepare a draft for the rest. It should pass the conversation to a person when it is not sure, and the customer should always be able to ask for one.\n\nAgree on this before anything is built. It is easier to widen what the assistant may do than to apologise for what it did."
      ],
      [
        "What to prepare before you ask for a quote",
        "Write down which number you want to use and who answers it now. Save a few dozen real questions and sort them into groups. List the moments when a customer should hear from you. Note where your orders live today, even if the answer is a notebook.\n\nCheck that you can prove the business is yours, with documents that carry the same name. Then ask any supplier three things: which official route they use, whose account it will be, and what you will pay to Meta apart from what you pay to them. The account should be yours."
      ]
    ]
  },
  {
    id: "brief",
    slug: "how-to-brief-a-developer-without-technical-words",
    tag: "Working together",
    mins: 3,
    title: "How to brief a developer without technical words.",
    lead: "Describe what happens on a normal day and what goes wrong. Choosing the technology is the developer’s job.",
    body: [
      [
        "You already know the important part",
        "Many owners delay a project because they think they need a specification first. They do not. You know what customers ask for, where orders get stuck and which mistake costs the most. A developer can learn a new tool in a week. Learning your business from the outside takes much longer.\n\nSo write about the business, in the words you would use with a new employee."
      ],
      [
        "Tell the story of one job",
        "Choose something that happened recently. A customer called about a delivery. Who picked up? What did they look at? Who did they ask? What did they write down, and where? How did the customer find out what happened?\n\nWrite it as a story with real steps, including the awkward ones. “Then Mitu checks the blue notebook” is more useful than “inventory management module”, because it shows exactly what has to be replaced."
      ],
      [
        "Describe the problem before the feature",
        "“We need an app” is an answer. The developer needs the question. Try this pattern: when this happens, this person has to do that, and it goes wrong because of this.\n\nFor example: when a dealer orders at night, nobody sees it until morning, and by then the item may be sold to someone else. That sentence can be solved in several ways, and some of them are much cheaper than an app. If you only ask for the app, you may never hear about the others."
      ],
      [
        "Show, do not summarise",
        "Collect the real things. A photo of the order book. The spreadsheet with its strange column names. A screenshot of a long conversation with a customer. The form that everybody fills in wrongly.\n\nCover names, phone numbers and prices before you send anything to somebody you have not hired yet. The shape of the information is what they need, and they can see the rest later under an agreement."
      ],
      [
        "Say what must not change",
        "Every business has something that works well and should survive. Perhaps your oldest customer always calls, and always will. Perhaps your packers like paper. Perhaps the accountant needs the same report on the same day each month.\n\nWrite these down. People rarely think to mention them, and they are expensive to discover after launch."
      ],
      [
        "Explain what good looks like",
        "You do not need targets with decimals. Say what you would notice. Nobody calls to ask where an order is. I can see today’s sales without asking anyone. A new person can take an order on their first day.\n\nThen put them in order. If only one could come true, which would you choose? That answer tells the developer what to build first, and it protects you when the list grows later."
      ],
      [
        "Be open about limits",
        "Say if there is a budget you cannot pass, a date that matters or a person who must agree. Mention what you tried before and why it failed. None of this weakens your position. It stops people from proposing things you will never buy.\n\nIf you are not ready to share a figure, ask for options instead: the smallest useful version, and what each addition would bring."
      ],
      [
        "Listen for the questions",
        "A good developer will answer your brief with questions about people and exceptions. What if the customer changes their mind? Who approves that? What happens when the internet is down? If the first reply is a list of technologies and a price, they may not have read it.\n\nAsk them to describe your problem back to you in their own words. If it sounds like your business, you have found somebody you can work with."
      ]
    ]
  },
  {
    id: "check",
    slug: "what-to-check-before-you-pay-for-a-website",
    tag: "Websites",
    mins: 3,
    title: "What to check before you pay for a website.",
    lead: "Make sure you own the domain, the accounts and the content. Then test the site as a customer would, on a phone.",
    body: [
      [
        "Whose name is on the domain?",
        "Your domain is your address on the internet. It should be registered to your business, in an account you can sign in to, with an email address you control. If the person who built the site registered it for you as a favour, ask for it to be moved into your name now, while everybody is friendly.\n\nThis is the first check because it is the hardest one to fix later. A website can be rebuilt. A lost domain takes your email and your printed cards with it."
      ],
      [
        "Can you get in without asking?",
        "Ask for your own sign-in to the hosting, the website editor, the analytics and any paid service the site depends on. Then try each one yourself, in front of them if possible. A list of passwords in a message does not count until you have used it.\n\nAsk which of these have a yearly fee, when it is due and whose card is on file. Sites do go offline because a renewal notice went to somebody who had moved on."
      ],
      [
        "Use it on a cheap phone",
        "Turn off the office Wi-Fi and open the site on an ordinary phone. Does it appear quickly enough that you would wait for it? Can you read it without zooming? Can you press the buttons with your thumb?\n\nNow do the thing you want customers to do. Send the enquiry. Place a test order. Call the number by tapping it. Check that the message arrives, that it goes to the right person and that the customer sees something reassuring afterwards."
      ],
      [
        "Read every word as a stranger",
        "Look for sample text, wrong prices, old photographs and names of other companies left over from a template. Check that the first screen says what you do and where. Ask somebody outside your trade to find a price and a phone number while you watch and say nothing.\n\nAsk where the pictures came from. You need the right to use them, and “from the internet” is not a right."
      ],
      [
        "Can people find it?",
        "Each page should have its own title and description, written for people. If you had an old site, its addresses should lead to the matching new pages, so that saved links still work. The site should have been added to Google Search Console, in an account that belongs to you.\n\nNobody can promise you first place in search results. Be careful with anyone who does. What they can promise is a site that search engines are able to read."
      ],
      [
        "What happens when it breaks?",
        "Ask who you contact, how, and what counts as a fault and what counts as new work. Ask how often copies are made and whether anybody has ever restored one. Ask who installs updates.\n\nGet the answers in writing, even if it is only an email. You are not being difficult. You are finding out whether there is a plan."
      ],
      [
        "Can you change it yourself?",
        "Try it before the last payment. Change a price, add a photograph and take a page down. If you need the developer for every comma, the site will be out of date by the end of the season.\n\nIf you would rather not do it yourself, that is fine too. Then agree what small changes cost and how long they take."
      ],
      [
        "Tie the last payment to the handover",
        "Agree at the start that the final part is paid when the checks on this page are done. It is fair to both sides, since the developer knows exactly what finished means.\n\nWhen everything passes, pay promptly and say thank you. You will want these people to answer the phone next year."
      ]
    ]
  }
];

/** What the reading page and search engines need on top of the article itself. */
type Extra = {
  /** Page title for search results, in the words people type. */
  search: string;
  /** 140 to 160 characters. */
  description: string;
  /** Two or three sentences that answer the question on their own. */
  answer: string;
};

const extras: Record<string, Extra> = {
  facebook: {
    search: "Selling on a Facebook page: why you need a shop too",
    description: "A Facebook page is good at being found and poor at taking orders. See why every sale waits for a reply, and how to start a simple shop with your best sellers.",
    answer: "Keep the page, because it brings people in. Give those people somewhere to see the price, check the stock and order without waiting for you, starting with your best sellers."
  },
  trust: {
    search: "Is an old website costing you customers? How to check",
    description: "Customers who hear about you still look you up. Learn which small signs on an old website make them doubt you, and how to test your own site in ten minutes.",
    answer: "Yes, an old website can lose people who were already interested. Say what you do in the first line, show real work, make sure it fits a phone and keep the contact details correct."
  },
  browse: {
    search: "Why shoppers leave an online shop without buying",
    description: "Hidden prices, vague sizes, late delivery charges, forced accounts and silence after payment. Five small things that make shoppers leave, and how to fix each.",
    answer: "Most of it is missing information. Show the price, real measurements and the delivery charge early, let people order as a guest, and send a message as soon as they have paid."
  },
  price: {
    search: "How much does custom software cost? What decides the price",
    description: "Roles, rules, connections and old data decide the price of custom software more than screens do. See what drives cost up and how to spend less without regret.",
    answer: "The price depends on how many different jobs people do in the system, how many rules and exceptions it handles, what it connects to, how much old data has to move and how serious a failure would be. You can only get a reliable figure after someone has followed your real work and written down the scope."
  },
  sheet: {
    search: "Spreadsheet or custom software: how to tell what you need",
    description: "When is a spreadsheet enough, and when do you need software? Clear signs for both, the cheaper steps in between, and a simple test you can do this week.",
    answer: "Stay with a spreadsheet if one or two people use it, it changes rarely and mistakes are easy to spot. Look at software when several people depend on it, the same information is typed twice, or different people should see different things. Try a ready-made tool before a custom one if your process is ordinary for your trade."
  },
  whatsapp: {
    search: "How to connect WhatsApp to your order system",
    description: "WhatsApp can be linked to your orders through Meta’s official platform, with Meta’s own approvals and charges. What to build first, avoid and prepare.",
    answer: "Yes, you can connect WhatsApp to your orders through the WhatsApp Business Platform. Meta has its own checks, message rules and charges, so confirm those first. Begin with simple order updates and a shared inbox, and keep a person in charge of refunds, complaints and special prices."
  },
  brief: {
    search: "How to brief a web or software developer in plain words",
    description: "You do not need a technical specification to start a software project. How to describe your work, your problems and your limits so a developer understands.",
    answer: "Tell the story of one real job from start to finish, say where it goes wrong and who it affects, and show the actual forms and spreadsheets you use. Add what must not change and which improvement matters most. That is enough for a good developer to begin asking the right questions."
  },
  check: {
    search: "Website handover checklist: what to check before you pay",
    description: "A plain checklist before the final payment on a website: domain ownership, sign-ins, a phone test, content, search, backups and who fixes it when it breaks.",
    answer: "Before the final payment, confirm that the domain and every account belong to you, sign in to each one yourself, and complete a real enquiry or order on an ordinary phone. Then get it in writing who fixes problems and how backups work."
  }
};

export type FullArticle = Article & Extra;

export const allArticles: FullArticle[] = [...first, ...more].map((a) => ({
  ...a,
  ...(extras[a.id] ?? { search: a.title, description: a.lead, answer: a.lead })
}));

export const findArticle = (slug: string) => allArticles.find((a) => a.slug === slug);

/** Same subject first, then the next ones in the list. */
export function relatedArticles(article: FullArticle, count = 3): FullArticle[] {
  const at = allArticles.indexOf(article);
  const rest = [...allArticles.slice(at + 1), ...allArticles.slice(0, at)];
  return [...rest.filter((a) => a.tag === article.tag), ...rest.filter((a) => a.tag !== article.tag)].slice(0, count);
}
