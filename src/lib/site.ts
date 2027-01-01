import type { IconName } from "@/data/icons";

export const site = {
  name: "Webcomize",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://webcomize.com").replace(/\/$/, ""),
  email: "hello@webcomize.com",
  calendar: "https://calendly.com/webcomize/book-a-free-strategy-call",
  title: "Webcomize | Websites, custom software and AI automation",
  description:
    "Webcomize builds websites, online shops, custom business software, mobile apps and AI automation for companies that have outgrown spreadsheets, inboxes and phone calls.",
  slogan: "Your business. Built smarter.",
};

export const socials: { name: string; url: string; icon: IconName }[] = [
  { name: "Facebook", url: "https://www.facebook.com/webcomize", icon: "facebook" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/webcomize/", icon: "linkedin" },
  { name: "Instagram", url: "https://www.instagram.com/webcomize/", icon: "instagram" },
  { name: "Behance", url: "https://www.behance.net/webcomizeagency", icon: "behance" },
  { name: "YouTube", url: "https://www.youtube.com/@Webcomizeagency", icon: "youtube" },
];

export const nav: [href: string, label: string][] = [
  ["/services", "Services"],
  ["/work", "Work"],
  ["/#industries", "Industries"],
  ["/about", "About"],
  ["/insights", "Insights"],
];
