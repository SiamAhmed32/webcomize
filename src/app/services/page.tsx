import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Pic, Scene } from "@/components/media";
import { Arrow, JsonLd, Tick } from "@/components/ui";
import { servicePages } from "@/data/service-pages";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import "./services.css";

const title = "Web, software, app and AI development services";
const description = "Websites, online shops, custom software, mobile apps, AI automation and repairs to systems you already have. Find the one that fits your working week.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", siteName: site.name, title, description, url: "/services" },
};

/** A large picture for each service. The repair service has a drawing instead. */
const looks: Record<string, string> = { websites: "cover-sinamm", shops: "cover-coastal", software: "cover-erp", mobile: "cover-broad", ai: "cover-aidesk" };
const thumbs: Record<string, string> = { websites: "industry-services", shops: "insight-whatsapp", software: "photo-late", mobile: "industry-construction", ai: "insight-facebook", rescue: "insight-sheet" };

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
              ],
            },
            {
              "@type": "ItemList",
              itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${site.url}/services/${s.id}` })),
            },
          ],
        }}
      />
      <section className="page-hero sv-hero">
        <div className="wrap sv-split sv-top">
          <div>
          <h1>Start with the part of the week that hurts.</h1>
          <p className="big">You do not have to know what to ask for. Tell us what keeps going wrong, and we will say whether it needs a website, a shop, software, an app or only a small repair.</p>
          </div>
          <figure><div className="sv-box"><Pic name="meet-map" alt="" sizes="(max-width: 899px) 100vw, 60vw" eager /></div><figcaption>Sample photo</figcaption></figure>
        </div>
      </section>

      <section className="sv-week" aria-labelledby="week-h">
        <div className="wrap">
          <h2 id="week-h">Which one sounds like you?</h2>
          <ul className="sv-says">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.id}`}>
                  <Pic name={thumbs[s.id]} alt="" sizes="180px" />
                  <b>“{servicePages[s.id].say}”</b>
                  <span>{s.name}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
          <p className="sv-made">Sample photos</p>
        </div>
      </section>

      <section className="sv-all" aria-labelledby="all-h">
        <div className="wrap">
          <div className="head">
            <h2 id="all-h">Six kinds of work.</h2>
            <p>Two of these often go together, such as a shop with stock software behind it. We plan them as one job.</p>
          </div>
          <ul className="sv-rows">
            {services.map((s) => (
              <li className={`sv-row sv-${s.id}`} key={s.id}>
                <div className="sv-look">{looks[s.id] ? <Pic name={looks[s.id]} alt="" sizes="(max-width: 899px) 100vw, 60vw" /> : <div className="sv-box"><Scene id="rescue" /></div>}</div>
                <div className="sv-txt">
                  <h3><Link href={`/services/${s.id}`}>{s.name}</Link></h3>
                  <p className="big">{s.line}</p>
                  <ul>{s.items.map((t) => <li key={t}><Tick />{t}</li>)}</ul>
                  <p className="sv-fit">{s.fit}</p>
                  <p className="sv-go" aria-hidden="true"><span>See what is included<Arrow /></span></p>
                </div>
              </li>
            ))}
          </ul>
          <p className="sv-made">The websites, the shop and the order system are from our founder’s earlier work. The phones show a website, not an app. The inbox and the old order form are drawings with made-up names.</p>
        </div>
      </section>

      <Cta title="Not sure which one it is?" text="Describe a normal week and where it goes wrong. We will tell you honestly whether software would help." />
    </>
  );
}
