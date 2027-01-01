import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Cta } from "@/components/Cta";
import { BrowserFrame, Show } from "@/components/media";
import { ProjectCard } from "@/components/ProjectCard";
import { Arrow, Ext, JsonLd } from "@/components/ui";
import { allWork, concepts, liveWork, smallProjects } from "@/data/work";
import { site } from "@/lib/site";
import { WorkFilter } from "./WorkFilter";
import "./work.css";

const title = "Our work: websites, online shops and business software";
const description = "Live websites, shops and business systems from our founder’s earlier work, plus design concepts. See the problem behind each one and how it was solved.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { type: "website", siteName: site.name, title, description, url: "/work" },
};

const types: [name: string, ids: string[]][] = [
  ["Shops and ordering", ["coastal", "sannai", "elan", "wholesale"]],
  ["Business systems", ["erp", "dineflow", "construction", "dental"]],
  ["Websites", ["akashbari", "sage", "sinamm", "form-finish"]],
  ["Learning", ["broad", "lso"]],
];
const kinds: Record<string, string> = {
  ...Object.fromEntries(types.flatMap(([name, ids]) => ids.map((id) => [`/work/${id}`, name]))),
  ...Object.fromEntries(smallProjects.map((p) => [p.url, "Shops and ordering"])),
};

/** Real screens along the bottom of the hero. */
const strip = liveWork.filter((w) => ["akashbari", "sage", "sinamm"].includes(w.id));

export default function WorkPage() {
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
                { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
              ],
            },
            {
              "@type": "ItemList",
              itemListElement: allWork.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.name, url: `${site.url}/work/${w.id}` })),
            },
          ],
        }}
      />
      <section className="page-hero wk-top">
        <div className="wrap">
          <h1>Real businesses. Very different bad days.</h1>
          <p className="big">Each project starts with something that kept going wrong. Open one to see the problem, who had it, and what changed.</p>
          <div className="wk-strip" aria-hidden="true">
            {strip.map((w) => <BrowserFrame key={w.id} name={w.shot ?? ""} host={w.host ?? ""} alt="" />)}
          </div>
        </div>
      </section>

      <WorkFilter kinds={kinds}>
        <section className="wk-sec" aria-labelledby="live-h">
          <div className="wrap">
            <div className="head">
              <h2 id="live-h">In use, not in a drawer.</h2>
              <p>Products from our founder’s earlier engineering roles. Every screen here belongs to a working website or system.</p>
            </div>
            <ul className="wk-list">
              {liveWork.map((w) => (
                <li className="wk-row" key={w.id} style={{ "--c": w.color } as CSSProperties}>
                  <div className="wk-box"><Show work={w} /></div>
                  <div className="wk-txt">
                    <p className="wk-who"><b>{w.name}</b><span>{w.field}</span></p>
                    <h3><Link href={`/work/${w.id}`}>{w.title}</Link></h3>
                    <p>{w.text}</p>
                    <span className="btn" aria-hidden="true">See how it works<Arrow /></span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wk-sec" aria-labelledby="small-h">
          <div className="wrap">
            <div className="head">
              <h2 id="small-h">Three more you can open now.</h2>
              <p>Also from our founder’s earlier work. These links go straight to the live sites.</p>
            </div>
            <ul className="wk-lives">
              {smallProjects.map((p) => (
                <li key={p.url}>
                  <Ext href={p.url}>
                    <BrowserFrame name={p.shot} host={new URL(p.url).host} alt={`${p.name} website`} />
                    <h3>{p.name}<Arrow /></h3>
                    <p>{p.text}</p>
                    <small>{p.field}</small>
                  </Ext>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wk-sec" aria-labelledby="idea-h">
          <div className="wrap">
            <div className="head">
              <h2 id="idea-h">Drawn from problems we keep meeting.</h2>
              <p>Three design concepts, and three systems from earlier roles shown without client names.</p>
            </div>
            <ul className="six">{concepts.map((w) => <ProjectCard key={w.id} work={w} />)}</ul>
          </div>
        </section>
      </WorkFilter>

      <Cta title="What is your bad day?" text="Tell us what keeps going wrong. The first call is 30 minutes, and we will say honestly whether software would help." />
    </>
  );
}
