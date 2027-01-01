import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Pic, Scene } from "@/components/media";
import { ProjectCard } from "@/components/ProjectCard";
import { Arrow, Btn, JsonLd, Tick } from "@/components/ui";
import { meetings } from "@/data/home";
import { images } from "@/data/images";
import { servicePages } from "@/data/service-pages";
import { services } from "@/data/services";
import { allWork, getWork } from "@/data/work";
import { site } from "@/lib/site";
import { fragments, tiles } from "../fragments";
import { Moment } from "../moment";
import "../services.css";

/** Sample photos for the five meetings, in order. */
const meetPhotos = ["meet-call", "meet-map", "meet-review", "meet-demo", "meet-hand"];

/** Real captures among the drawn examples. */
const real: Record<string, string> = {
  websites: " The phone shows the real Sage Academy website, from our founder’s earlier work.",
  shops: " The product rows are from the real Sannai website, from our founder’s earlier work.",
  mobile: " The photo is a sample.",
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return {};
  const { title, description } = page;
  const url = `/services/${slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: "website", siteName: site.name, title, description, url } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  const page = servicePages[slug];
  if (!service || !page) notFound();

  const url = `${site.url}/services/${slug}`;
  const shown = page.show ? getWork(page.show) : undefined;
  const related = allWork.filter((w) => page.related.includes(w.id));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: service.name, serviceType: page.title, description: page.description, url, provider: { "@type": "Organization", name: site.name, url: site.url } },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
                { "@type": "ListItem", position: 3, name: service.name, item: url },
              ],
            },
          ],
        }}
      />
      <section className="page-hero sv-hero">
        <div className="wrap">
          <Link className="sv-back" href="/services"><Arrow />All services</Link>
          <div className="sv-split sv-top">
            <div>
              <p className="tags"><span>{service.name}</span></p>
              <h1>{page.h1}</h1>
              <p className="big">{page.intro}</p>
              <div className="acts"><Btn href="/contact" look="white">Book a first call</Btn></div>
            </div>
            <figure>
              <div className="sv-box">
                {shown && <Pic name={`cover-${shown.id}`} alt={`${shown.name} on screen`} sizes="(max-width: 899px) 100vw, 60vw" eager />}
                {page.scene && <Scene id={page.scene} />}
              </div>
              <figcaption>{shown ? `${shown.name}, from our founder’s earlier work.` : "A drawing of the idea, with made-up names."}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={`sv-inc sv-${slug}`} aria-labelledby="in-h">
        <div className="wrap">
          <div className="head">
            <h2 id="in-h">What is included.</h2>
            <p>The exact list is agreed with you before we build. These are the parts most projects need.</p>
          </div>
          <ul className="sv-bento">
            {tiles[slug].map(([part, size, tone]) => {
              const [name, text] = page.included[part];
              return (
                <li key={name} className={`sv-tile t-${size} t-${tone}`}>
                  <div className="sv-draw" aria-hidden="true"><div className="fr">{fragments[slug][part]}</div></div>
                  <div className="sv-say"><h3>{name}</h3><p>{text}</p></div>
                </li>
              );
            })}
          </ul>
          <p className="sv-made">Drawn examples, with made-up names and amounts.{real[slug]}</p>
        </div>
      </section>

      <Moment slug={slug} />

      <section className="sv-signs" aria-labelledby="signs-h">
        <div className="wrap">
          <h2 id="signs-h">Do you need it?</h2>
          <div className={`sv-pair${page.photo in images ? " sv-pic" : ""}`}>
            {page.photo in images && <Pic name={page.photo} alt="" className="sv-photo" />}
            <div className="sv-yes"><h3>Signs that you do</h3><ul>{page.need.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h3>Signs that you do not</h3><ul>{page.skip.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="sv-how" aria-labelledby="how-h">
        <div className="wrap two">
          <div>
            <h2 id="how-h">How it goes.</h2>
            <p>{page.how}</p>
          </div>
          <ol className="sv-steps">
            {meetings.map((m, i) => (
              <li key={m.name}>
                {meetPhotos[i] in images && <Pic name={meetPhotos[i]} alt="" sizes="(max-width: 599px) 100vw, 380px" />}
                <div>
                <h3>{m.name}</h3>
                <p className="sv-len">{m.len}. {m.who}.</p>
                <p>{m.get}</p>
                <p className="sv-out"><Tick />{m.out}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sv-rel" aria-labelledby="rel-h">
        <div className="wrap">
          <div className="head">
            <h2 id="rel-h">Problems like yours.</h2>
            <p>{page.note}</p>
          </div>
          <ul className="six">{related.map((w) => <ProjectCard key={w.id} work={w} />)}</ul>
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-h">
        <div className="wrap two">
          <h2 id="faq-h">Before you ask.</h2>
          <div><Faq items={page.faqs} /></div>
        </div>
      </section>

      <Cta title={page.cta[0]} text={page.cta[1]} />
    </>
  );
}
