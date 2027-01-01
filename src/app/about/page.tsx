import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { BrowserFrame, PhoneFrame, Pic } from "@/components/media";
import { Btn, JsonLd, Mark, Tick } from "@/components/ui";
import { meetings, roles } from "@/data/home";
import { images } from "@/data/images";
import { getWork, type Work } from "@/data/work";
import { site, socials } from "@/lib/site";
import { ruleFragments } from "../services/fragments";
import "./about.css";

export const metadata: Metadata = {
  title: "About our software and web studio in Bangladesh",
  description: "Webcomize is a software studio in Bangladesh. We build websites, shops, custom software and AI automation, and take projects from anywhere online.",
  alternates: { canonical: "/about" },
};

const facts = [
  ["Where we are", "Bangladesh"],
  ["Where projects come from", "Open to work at home, and from the USA, the UK, Europe and Australia"],
  ["How we meet", "Online, arranged around your working day"],
  ["What we build", "Websites, online shops, custom software, mobile apps and AI automation"],
  ["Founder", "Kaosar Ahmed Siam, engineer"],
];

const rules = [
  ["You may not need us", "If one or two people use a spreadsheet and mistakes are easy to spot, keep it. If your process is the same as everyone else’s in your trade, a ready-made tool will do. We will say so on the first call."],
  ["You see it before it is built", "You click through the screens first, while changing your mind is cheap. The scope and the price are written down before any build work starts."],
  ["One complete job at a time", "Larger projects are split into releases. Each one finishes a whole job, such as taking an order from start to delivery, so your team can use it early."],
  ["A person approves what matters", "Automation can answer, sort and draft. Refunds, complaints, price changes and anything uncertain go to somebody on your team."],
];

const made = ["coastal", "erp", "lso"].map(getWork).filter((w): w is Work & { shot: string } => Boolean(w?.shot));

/** One picture for each meeting, in the order of the meetings. */
const meetingPhotos = ["meet-call", "meet-map", "meet-review", "meet-demo", "meet-hand"];
/** Sample portraits, in the order of the roles after the founder. File names are only file names, not staff. */
const portraits = ["nusrat", "tanvir", "farhana", "rezaul", "maliha", "imran", "sadia", "arif", "tasnim", "nabil", "rumana"].map((n) => `team-${n}`);

/** A photograph from public/img, or a plain brand tile when it is not listed in data/images.ts. */
function Photo({ name, alt, sizes }: { name?: string; alt: string; sizes: string }) {
  return <div className="ab-photo">{name && images[name] ? <Pic name={name} alt={alt} sizes={sizes} /> : <Mark />}</div>;
}

export default function About() {
  const url = `${site.url}/about`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": url,
              url,
              name: `About ${site.name}`,
              description: metadata.description,
              inLanguage: "en",
              mainEntity: {
                "@type": "Organization",
                "@id": `${site.url}/#company`,
                name: site.name,
                url: site.url,
                email: site.email,
                slogan: site.slogan,
                description: site.description,
                founder: { "@type": "Person", name: "Kaosar Ahmed Siam", jobTitle: "Founder and engineer" },
                address: { "@type": "PostalAddress", addressCountry: "BD" },
                areaServed: ["Bangladesh", "United States", "United Kingdom", "Europe", "Australia"],
                sameAs: socials.map((s) => s.url),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "About", item: url },
              ],
            },
          ],
        }}
      />

      <section className="page-hero">
        <div className="wrap">
          <h1 data-hero>We ask about your week before we open a laptop.</h1>
          <p>Webcomize is a software studio in Bangladesh. We build websites, shops and systems for companies that have outgrown spreadsheets, inboxes and phone calls.</p>
          <figure className="ab-wide">
            <Photo name="photo-team" alt="People working through a plan together at a table" sizes="(max-width: 1440px) 92vw, 1300px" />
            {images["photo-team"] && <figcaption>Sample photo</figcaption>}
          </figure>
        </div>
      </section>

      <section className="ab-who" aria-labelledby="who">
        <div className="wrap two">
          <div>
            <h2 id="who" data-split>Based in Bangladesh. Online everywhere else.</h2>
            <figure className="ab-office" data-up>
              <Photo name="meet-hand" alt="Desks and screens in an office" sizes="(max-width: 899px) 92vw, 40vw" />
              {images["meet-hand"] && <figcaption>Sample photo</figcaption>}
            </figure>
          </div>
          <div>
            <div className="ab-text" data-up>
              <p>The problem is rarely the technology. It is an order that lives in a message, a price that lives in somebody’s head and a customer who has called twice to ask where things are.</p>
              <p>We start with how that work gets done today, find where time or orders are being lost, and build around it. Sometimes that is a full system. Sometimes it is one better screen on the software you already have.</p>
            </div>
            <dl className="ab-facts" data-up>
              {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="ab-made" aria-labelledby="founder">
        <div className="wrap">
          <div className="head">
            <h2 id="founder" data-split>Started by an engineer who has shipped this before.</h2>
            <p data-up>These products come from Kaosar Ahmed Siam’s earlier engineering roles. Open one to see the problem it was made for.</p>
          </div>
          <ul className="ab-shots">
            {made.map((w) => (
              <li key={w.id} data-up>
                <Link href={`/work/${w.id}`}>
                  <div className="ab-stage">
                    <BrowserFrame name={w.shot} host={w.host ?? ""} alt={`${w.name} on a computer`} />
                    {w.id === "coastal" && w.phone && <PhoneFrame name={w.phone} alt={`${w.name} on a phone`} />}
                  </div>
                  <div className="ab-cap">
                    <h3>{w.name}</h3>
                    <p>{w.title}</p>
                    <small>{w.kind}, {w.field}</small>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Btn href="/work" look="white">See all the work</Btn>
        </div>
      </section>

      <section className="ab-how" aria-labelledby="rules">
        <div className="wrap">
          <h2 id="rules" data-split>What stays the same on every job.</h2>
          <ul className="ab-rules">
            {rules.map(([name, text], i) => (
              <li key={name} data-up>
                <div className="ab-draw" aria-hidden="true"><div className="fr">{ruleFragments[i]}</div></div>
                <div><h3>{name}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
          <p className="ab-drawn">Drawn examples, with made-up names and dates.</p>
        </div>
      </section>

      <section className="ab-meet" aria-labelledby="project">
        <div className="wrap">
          <h2 id="project" data-split>How a project goes, meeting by meeting.</h2>
          <ol className="ab-steps">
            {meetings.map((m, i) => (
              <li key={m.name} data-up>
                <Photo name={meetingPhotos[i]} alt="" sizes="(max-width: 599px) 92vw, 50vw" />
                <div>
                  <h3>{m.name}</h3>
                  <p className="ab-len">{m.len}, with {m.who[0].toLowerCase() + m.who.slice(1)}</p>
                  <p>{m.get}</p>
                  <p className="ab-out"><Tick />{m.out}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="ab-sample">Sample photos</p>
        </div>
      </section>

      <section className="ab-team" aria-labelledby="team">
        <div className="wrap">
          <div className="head">
            <h2 id="team" data-split>The jobs that go into yours.</h2>
            <p data-up>Engineering, design, analysis, testing and coordination work together, so nothing gets lost between them. One person may do more than one of these jobs.</p>
          </div>
          {portraits.some((name) => images[name]) && (
            <p className="ab-note">The photos of people on this page are samples made with AI. They are not our staff, and real photos will replace them.</p>
          )}
          <ul className="ab-people">
            {roles.map((r, i) => (
              <li key={r.role} data-up>
                <Photo name={i ? portraits[i - 1] : undefined} alt={i ? "Sample portrait" : ""} sizes="(max-width: 599px) 46vw, (max-width: 1099px) 30vw, 23vw" />
                <h3>{r.role}</h3>
                {i === 0 && <p className="ab-name">Kaosar Ahmed Siam</p>}
                <p>{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta title="Tell us about your week." text="Use your own words. The first call is free, and we will tell you honestly whether software would help." />
    </>
  );
}
