export type Article = { id: string; slug: string; tag: string; mins: number; title: string; lead: string; body: [heading: string, text: string][] };

export const articles: Article[] = [
  {
    id: "facebook",
    slug: "your-facebook-page-is-not-a-shop-it-is-a-queue",
    tag: "Selling online",
    mins: 3,
    title: "Your Facebook page is not a shop. It is a queue.",
    lead: "A page brings people to you. Then every one of them has to wait for a person to reply.",
    body: [
      [
        "Every sale waits for a reply",
        "A buyer sees the product, asks for the price and waits. If you answer in five minutes, good. If you are asleep, travelling or packing, they keep scrolling. The interest was real. The reply was late."
      ],
      [
        "The same answers, all day",
        "Price, size, colour, delivery charge. The answers rarely change, yet someone types them again for each person. That time could go into sourcing, packing or finding new customers."
      ],
      [
        "You do not own the queue",
        "Reach changes, accounts get restricted and old messages are hard to search. A customer list and an order history that belong to you are worth keeping somewhere you control."
      ],
      [
        "What to do about it",
        "Keep the page. It is good at being found. Give it somewhere to send people: a product link with the price, the stock and a way to order. Start with your ten best sellers and see how many questions stop."
      ]
    ]
  },
  {
    id: "trust",
    slug: "customers-check-your-website-after-they-hear-about-you",
    tag: "Websites",
    mins: 3,
    title: "Customers check your website after they hear about you.",
    lead: "Most people arrive already half convinced. An old website is where some of them change their mind.",
    body: [
      [
        "They are looking for a reason to relax",
        "A referral gives you a name. The website is where the customer checks that the name is real: what you do, where you are, who else you serve, how to reach you. Missing answers feel like warnings."
      ],
      [
        "Small signs do the damage",
        "A notice from three years ago. A phone number that no longer works. A page that will not fit a phone. None of these say anything about the quality of your work, but the visitor has nothing else to judge."
      ],
      [
        "Clear beats clever",
        "Say what you do in the first line. Show real work. Put the price or the price range where people look for it. Make the next step obvious and small."
      ],
      [
        "A ten-minute test",
        "Open your site on a phone that is not yours. Ask a friend outside your industry what you sell, what it costs and how to buy it. Whatever they cannot answer is your list of work."
      ]
    ]
  },
  {
    id: "browse",
    slug: "five-small-things-that-make-shoppers-give-up",
    tag: "E-commerce",
    mins: 4,
    title: "Five small things that make shoppers give up.",
    lead: "People rarely complain about a shop that is hard to use. They leave, and you never hear why.",
    body: [
      [
        "No price",
        "“Call for price” feels like the start of a negotiation. If prices vary, show a range and say what changes it."
      ],
      [
        "Sizes without meaning",
        "M means something different in every shop. Two measurements in centimetres answer the question and save a return."
      ],
      [
        "A delivery charge at the end",
        "A surprise on the last step undoes everything before it. Show the charge, or how it is worked out, on the product page."
      ],
      [
        "An account before the order",
        "Let people buy as a guest. Offer to save their details afterwards, when it helps them."
      ],
      [
        "Silence after paying",
        "The worry starts when the money leaves. A confirmation, a packed message and a delivery day answer the call before it is made."
      ]
    ]
  }
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
