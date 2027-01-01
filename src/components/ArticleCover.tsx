import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Article } from "@/data/articles";
import { images } from "@/data/images";
import "@/app/insights/reading.css";
import { Pic } from "./media";
import { Icon, Mark, Tick } from "./ui";

type Cover = { bg: string; art: ReactNode };

const chats = [
  ["Rafi", "Price?", "11:48 pm"],
  ["Mitu", "Is the blue one available?", "11:31 pm"],
  ["Sohel", "Size L hobe?", "10:57 pm"],
  ["Nadia", "Hello??", "10:40 pm"],
];

const cells = ["Order", "Customer", "Paid", "214", "Rahman", "yes", "215", "Rahmann", "YES", "216", "#REF!", "?", "217", "Karim", "ask Mitu"];

const covers: Record<string, Cover> = {
  facebook: {
    bg: "var(--blue)",
    art: (
      <div className="cv inbox">
        <header><Icon name="messenger" /><b>Page inbox</b><em>12</em></header>
        {chats.map(([name, text, time]) => (
          <p key={name}><u>{name[0]}</u><span><b>{name}</b>{text}</span><small>{time}</small></p>
        ))}
      </div>
    ),
  },
  trust: {
    bg: "#e6f1ff",
    art: (
      <div className="cv oldsite">
        <header><i /><i /><i /><span>your-company.com</span></header>
        <h4>WELCOME TO OUR WEBSITE</h4>
        <s>Notice: office closed for Eid 2023</s>
        <div><q /><q /><q /></div>
        <small>Best viewed in 1024 x 768</small>
      </div>
    ),
  },
  browse: {
    bg: "var(--royal)",
    art: (
      <div className="cv pay">
        <b>Checkout</b>
        <p><span>Linen panjabi, M</span><span>৳2,450</span></p>
        <p className="bad"><span>Delivery charge</span><span>৳180</span></p>
        <p className="bad"><span>Packaging</span><span>৳60</span></p>
        <p className="sum"><span>Total</span><span>৳2,690</span></p>
        <em>Create an account to continue</em>
      </div>
    ),
  },
  price: {
    bg: "var(--deep)",
    art: (
      <div className="cv rd-dials">
        <b>What moves the price</b>
        {[["Screens", 24], ["Roles", 58], ["Connections", 74], ["Rules and exceptions", 90]].map(([label, at]) => (
          <p key={label}><span>{label}</span><i style={{ "--at": `${at}%` } as CSSProperties} /></p>
        ))}
      </div>
    ),
  },
  sheet: {
    bg: "var(--ice)",
    art: (
      <div className="cv rd-sheet">
        <header><Icon name="googlesheets" /><b>orders_final_v7_NEW</b></header>
        <div>{cells.map((c, i) => <span key={i} className={c === "#REF!" ? "bad" : c === "ask Mitu" ? "sel" : undefined}>{c}</span>)}</div>
        <small>Mitu and Rafi are editing</small>
      </div>
    ),
  },
  whatsapp: {
    bg: "#0a5c4c",
    art: (
      <div className="rd-wa">
        <p className="cv"><Icon name="whatsapp" /><span>Two of the blue shirt, size L please</span></p>
        <div className="cv">
          <small>New order</small>
          <b>Blue shirt, L, 2 pieces</b>
          <p><Tick />Stock kept aside</p>
          <p><Tick />Payment link sent</p>
        </div>
      </div>
    ),
  },
  brief: {
    bg: "var(--act)",
    art: (
      <div className="cv rd-note">
        <b>How it works now</b>
        <p><s>Inventory management module</s></p>
        <p>Dealer calls at night</p>
        <p>Mitu checks the <mark>blue notebook</mark></p>
        <p>We call back at nine</p>
      </div>
    ),
  },
  check: {
    bg: "#dfeaff",
    art: (
      <div className="cv rd-check">
        <b>Before the last payment</b>
        <p><i><Tick /></i>Domain is in our name</p>
        <p><i><Tick /></i>We can sign in to everything</p>
        <p><i><Tick /></i>Test order worked on a phone</p>
        <p className="no"><i />Who fixes it if it breaks?</p>
      </div>
    ),
  },
};

/**
 * The picture for an article, with its own `cover` wrapper and background. Uses public/img/insight-{id}.webp
 * once it is listed in data/images.ts, and the drawn version until then.
 */
export function ArticleCover({ id }: { id: string }) {
  const photo = `insight-${id}`;
  const cover = covers[id];
  return (
    <div className="cover rd-cover" style={{ background: cover?.bg ?? "var(--royal)" }} aria-hidden="true">
      {images[photo] ? <Pic name={photo} alt="" sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 45vw" /> : (cover?.art ?? <Mark className="rd-mark" />)}
    </div>
  );
}

/** One item of the `rd-list` grid, on a light background. The whole card is the link. */
export function ArticleCard({ article, level: H = "h2" }: { article: Article; level?: "h2" | "h3" }) {
  return (
    <li className="rd-card" data-up>
      <ArticleCover id={article.id} />
      <p className="rd-tag">{article.tag}, {article.mins} minute read</p>
      <H><Link href={`/insights/${article.slug}`}>{article.title}</Link></H>
      <p>{article.lead}</p>
    </li>
  );
}
