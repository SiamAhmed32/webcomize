import type { ReactNode } from "react";
import { BrowserFrame, PhoneFrame, Pic } from "@/components/media";
import { Tick } from "@/components/ui";

/** A browser window with the first screen only, for a page whose long capture has gaps. */
const Window = ({ name, host, alt }: { name: string; host: string; alt: string }) => (
  <div className="bw"><p aria-hidden="true"><i /><i /><i /><span>{host}</span></p><div className="vp"><Pic name={name} alt={alt} sizes="(max-width: 599px) 100vw, 40vw" /></div></div>
);

/** One large band of real screens for each service, with its own layout and colour. */
type Band = { title: string; text: string; from: string; view: ReactNode };

const covers = [["construction", "A home builder’s selections on a computer and a phone"], ["wholesale", "A dealer’s order page with their own prices"], ["dental", "A dental lab’s cases, sorted by stage"]];
const phones = [["sannai", "Sannai"], ["sage", "Sage Academy"], ["broad", "Broad Academy"], ["akashbari", "Akashbari Holidays"], ["like", "Like Telecom"]];

const bands: Record<string, Band> = {
  websites: {
    title: "The first screen has to do the talking.",
    text: "Akashbari Holidays, Sage Academy and SINAMM Engineering. Open one on your own phone and see how quickly you find what you came for.",
    from: "Real websites from our founder’s earlier work.",
    view: (
      <div className="mo-sites">
        <BrowserFrame name="site-akashbari" host="akashbariholidays.com" alt="Akashbari Holidays home page on a computer" />
        <PhoneFrame name="phone-sage" alt="Sage Academy home page on a phone" />
        <PhoneFrame name="phone-sinamm" alt="SINAMM Engineering home page on a phone" />
      </div>
    ),
  },
  shops: {
    title: "Put the goods in the window.",
    text: "Search, categories and offers come first in all three of these shops, because that is what people reach for when they are ready to buy.",
    from: "Coastal Water Technologies, Sannai and Like Telecom. Real shops from our founder’s earlier work.",
    view: (
      <div className="mo-wall">
        <BrowserFrame name="site-coastal" host="coastalwatertechnologies.com" alt="Coastal Water Technologies shop with search and categories" />
        <BrowserFrame name="site-sannai" host="sannai.com.bd" alt="Sannai shop with a new arrival banner and categories" />
        <Window name="site-like" host="liketelecom.com.bd" alt="Like Telecom shop with phone offers and categories" />
      </div>
    ),
  },
  software: {
    title: "One screen for each person’s part of the job.",
    text: "A home builder, a dealer and a dental lab. The work is different every time, but nobody has to ask around to know where it stands.",
    from: "Systems from our founder’s earlier roles, shown without client names. The screens are drawings with made-up details.",
    view: <div className="mo-trip">{covers.map(([id, alt]) => <Pic key={id} name={`cover-${id}`} alt={alt} sizes="(max-width: 899px) 90vw, 42vw" />)}</div>,
  },
  mobile: {
    title: "Made for one thumb.",
    text: "These five are websites opened on a phone, not apps. They show how we treat a small screen: big pictures, few words, and the next step within reach.",
    from: "Real websites from our founder’s earlier work.",
    view: <div className="mo-phones">{phones.map(([id, name]) => <PhoneFrame key={id} name={`phone-${id}`} alt={`${name} website on a phone`} />)}</div>,
  },
  ai: {
    title: "It drafts. You decide.",
    text: "Follow one message from the customer’s phone to your answer. Nothing leaves without a yes from your team when the rule says it should wait.",
    from: "A drawing of the idea, with made-up names.",
    view: (
      <ol className="mo-steps">
        <li><h3>A message arrives</h3><div aria-hidden="true"><small>WhatsApp, 11:48 pm</small><p>The lamp I ordered came broken. Can I get my money back?</p></div></li>
        <li><h3>The assistant prepares</h3><div aria-hidden="true"><small>Found for you</small><ul><li><Tick />Order 1186, desk lamp</li><li><Tick />Delivered on Monday</li><li><Tick />Refund rule: ask a person</li></ul></div></li>
        <li><h3>A person answers</h3><div aria-hidden="true"><small>Waiting for approval</small><p>Sorry about that. We will send your money back today.</p><b><span>Approve</span><i>Change it</i></b></div></li>
      </ol>
    ),
  },
  rescue: {
    title: "Show what is missing. Hide the rest.",
    text: "In this textile system, a tick or a cross beside each order says which bank papers are still needed. Nobody has to open a folder to find out.",
    from: "Textile ERP, from our founder’s earlier work. It is here as an example of a clear screen, not as a repair.",
    view: <div className="mo-one"><BrowserFrame name="site-erp" host="Orders" alt="Textile ERP order list with ticks and crosses for each document" /></div>,
  },
};

export function Moment({ slug }: { slug: string }) {
  const band = bands[slug];
  return (
    <section className={`mo mo-${slug}`} aria-labelledby="mo-h">
      {slug === "ai" && <Pic name="poster-gem" alt="" className="mo-gem" sizes="(max-width: 899px) 100vw, 60vw" />}
      <div className="wrap mo-say">
        <h2 id="mo-h">{band.title}</h2>
        <div><p className="big">{band.text}</p><p className="mo-from">{band.from}</p></div>
      </div>
      <div className="mo-view">{band.view}</div>
    </section>
  );
}
