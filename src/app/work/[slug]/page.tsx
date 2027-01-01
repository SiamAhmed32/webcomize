import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Cta } from "@/components/Cta";
import { Pic, Show } from "@/components/media";
import { Arrow, Ext, Icon, JsonLd } from "@/components/ui";
import { icons, toolName, type IconName } from "@/data/icons";
import { images } from "@/data/images";
import { allWork, getWork, liveWork, type Work } from "@/data/work";
import { site } from "@/lib/site";
import { CloseUps, LongPage, Phones } from "../Gallery";
import { gallery } from "../shots";
import "../work.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allWork.map((w) => ({ slug: w.id }));

/** Search title and description for each project. */
const meta: Record<string, [title: string, description: string]> = {
  coastal: ["Wholesale ecommerce website: Coastal Water Technologies", "How a US wholesale store helps contractors find one fitting among more than ten thousand products, order it online and track it, without a phone call."],
  erp: ["Textile ERP software for orders, invoices and LC papers", "A textile ERP that keeps orders, invoices, letters of credit, suppliers and accounts together, so everyone can see which bank document is missing."],
  broad: ["Online course website for a coaching centre: Broad Academy", "How Broad Academy lets students find their class, see the fee and enrol from a phone, while parents book a counselling session in the same place."],
  sannai: ["Mobile accessories shop with dealer portal: Sannai", "The online shop of a Bangladeshi accessories brand, with deals and checkout for shoppers, a separate portal for dealers, and pages in two languages."],
  lso: ["Online practice exam platform: LSO Bar Exam", "Timed practice exams for future Ontario lawyers. Answers save as the student goes, the clock follows the real exam, and every answer is explained."],
  akashbari: ["Travel agency website staff can update: Akashbari Holidays", "A travel agency website where the office team adds destinations, packages and photos themselves, so the site always shows what is on sale today."],
  sage: ["Coaching centre website in Bangla: Sage Academy", "A Banasree coaching centre website, in Bangla, that shows parents the real classrooms, batches and teachers, and offers two free classes to start."],
  sinamm: ["Construction company website: SINAMM Engineering", "An engineering firm’s website with projects to filter, a machinery list, certificates and a safety record, ready for clients who check before they call."],
  dineflow: ["Restaurant order management design concept: DineFlow", "A design concept for restaurants. Dine-in, takeaway and delivery orders reach the kitchen on one screen, with tables, stock and staff beside them."],
  elan: ["Fashion shopping app design concept: Élan", "A design concept for a fashion label’s shopping app: large pictures, few words, price and stock shown early, and a checkout that takes a few taps."],
  "form-finish": ["Barber booking website design concept: Form & Finish", "A design concept for barbers and service businesses. Visitors see the work, compare three clear prices, and book a chair and a time without calling."],
  construction: ["Home building software for selections and approvals", "A home building platform where the owner chooses, the office approves the cost, and the site supervisor sees what to install, room by room, on a phone."],
  dental: ["Dental lab case tracking software", "A dental lab workflow where clinics send the case and scan together, the lab marks each stage, and both sides can see where a crown is without calling."],
  wholesale: ["Dealer ordering portal for wholesalers", "A dealer portal where approved buyers see their own prices and live stock, repeat last month’s order in one step, and track the delivery online."],
};

/** Sample photos for projects without real screens. Never used beside a live client product. */
const photos: Record<string, string> = {
  dineflow: "industry-hospitality", elan: "industry-commerce", "form-finish": "industry-services",
  construction: "industry-construction", dental: "industry-health", wholesale: "industry-wholesale",
};

/** One plain sentence about where the project comes from. */
function origin(work: Work) {
  if (liveWork.includes(work)) return "Our founder built this in an earlier engineering role, not as a Webcomize client project.";
  if (work.kind === "Design concept") return "This is a design concept. We drew it to show how we would approach the problem, and it was not made for a client.";
  return "Our founder built this kind of system in an earlier engineering role. It is shown without the client’s name, and the screen here is a drawing with made-up details.";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  const [title, description] = meta[slug] ?? [work.name, work.text];
  const url = `/work/${slug}`;
  const picture = work.shot ?? work.img;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: site.name, title, description, url, ...(picture && { images: [`/img/${picture}.webp`] }) },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const next = allWork[(allWork.indexOf(work) + 1) % allWork.length];
  const url = `${site.url}/work/${slug}`;
  const picture = work.shot ?? work.img;
  const tech = (work.tech ?? []).filter((t): t is IconName => t in icons);
  const live = liveWork.includes(work);
  const photo = photos[work.id] in images ? photos[work.id] : undefined;
  const { shots, phones, page } = gallery[work.id] ?? { shots: [] };
  // Websites with a phone view show both screens. Everything else shows its large device picture.
  const cover = work.phone ? undefined : `cover-${work.id}`;

  return (
    <div style={{ "--c": work.color } as CSSProperties}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: work.name,
              headline: work.title,
              description: work.text,
              genre: work.kind,
              about: work.field,
              url,
              ...(picture && { image: `${site.url}/img/${picture}.webp` }),
              ...(work.url && { sameAs: work.url }),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
                { "@type": "ListItem", position: 3, name: work.name, item: url },
              ],
            },
          ],
        }}
      />
      <section className="page-hero wk-hero">
        <div className="wrap">
          <Link className="wk-back" href="/work"><Arrow />All projects</Link>
          <p className="tags"><span>{work.kind}</span><span>{work.field}</span></p>
          <h1>{work.title}</h1>
          <div className="wk-sum">
            <p className="big"><b>{work.name}.</b> {work.text}</p>
            {work.url && <Ext href={work.url} className="btn white">Visit site<span className="sr"> of {work.name}, opens in a new tab</span><Arrow /></Ext>}
          </div>
          {cover && cover in images
            ? <div className={`wk-cover wk-cover-${work.id}`}><Pic name={cover} alt={`${work.name}, ${live ? "main screen" : "designed sample screens"}`} sizes="(max-width: 1440px) 92vw, 1300px" eager /></div>
            : <div className="wk-box wk-show" style={{ "--at": (phones?.[0] ?? 0) / 560 } as CSSProperties}><Show work={work} plain /></div>}
        </div>
      </section>

      <section className="wk-why" aria-labelledby="why-h">
        <div className="wrap">
          <div className="two">
            <h2 id="why-h">The problem</h2>
            <div>
              <p className="wk-say">{work.problem}</p>
              <p className="wk-note">{origin(work)}</p>
            </div>
          </div>
          <dl className="wk-facts">
            <div><dt>Field</dt><dd>{work.field}</dd></div>
            <div><dt>Who uses it</dt>{work.users.map((t) => <dd key={t}>{t}</dd>)}</div>
            {tech.length > 0 && <div><dt>Built with</dt>{tech.map((t) => <dd key={t}><Icon name={t} />{toolName[t]}</dd>)}</div>}
            {work.url && <div><dt>Live site</dt><dd><Ext href={work.url}>{work.host}<span className="sr">, opens in a new tab</span></Ext></dd></div>}
          </dl>
        </div>
      </section>

      {shots.length > 0 && (
        <section className="wk-look" aria-labelledby="look-h">
          <div className="wrap">
            <div className="wk-lh">
              <h2 id="look-h">A closer look</h2>
              {!live && <p>These screens are designed samples. The names and numbers in them are made up.</p>}
            </div>
            <CloseUps shots={shots} />
          </div>
        </section>
      )}

      <section className="wk-way" aria-labelledby="way-h">
        <div className="wrap">
          <h2 id="way-h">The same job, two ways.</h2>
          <div className="ba">
            <div><h3>The usual way</h3><ol>{work.before.map((t) => <li key={t}>{t}</li>)}</ol></div>
            <div className="af"><h3>With this in place</h3><ol>{work.after.map((t) => <li key={t}>{t}</li>)}</ol></div>
          </div>
        </div>
      </section>

      {phones && work.phone && (
        <section className="wk-band" aria-labelledby="phone-h">
          <div className="wrap">
            <h2 id="phone-h">In the hand</h2>
            <Phones name={work.name} id={work.id} starts={phones} />
          </div>
        </section>
      )}

      <section className="wk-dec" aria-labelledby="dec-h">
        <div className="wrap">
          <h2 id="dec-h">Decisions that matter</h2>
          <div className={photo ? "wk-picks wk-with" : "wk-picks"}>
            {photo && <figure className="wk-photo"><Pic name={photo} alt="" /><figcaption>Sample photo, not a client.</figcaption></figure>}
            <ul>{work.choices.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      {page !== undefined && (
        <section className="wk-run" aria-labelledby="run-h">
          <div className="wrap">
            <div className="wk-lh">
              <h2 id="run-h">The page itself</h2>
              <p>A long capture of the live site.</p>
            </div>
            <LongPage name={work.name} id={work.id} host={work.host ?? ""} start={page} />
          </div>
        </section>
      )}

      <section className="wk-next" style={{ "--c": next.color } as CSSProperties} aria-labelledby="next-h">
        <div className="wrap">
          <Link href={`/work/${next.id}`}>
            <div>
              <h2 id="next-h">Next: {next.name}</h2>
              <strong>{next.title}</strong>
              <span className="wk-go">See how it works<Arrow /></span>
            </div>
            <div className="wk-np" aria-hidden="true"><Pic name={`cover-${next.id}`} alt="" sizes="(max-width: 699px) 94vw, 62vw" /></div>
          </Link>
        </div>
      </section>

      <Cta title="Does this sound like your week?" text="Tell us where the job gets stuck. The first call is 30 minutes, and we will say honestly whether software would help." />
    </div>
  );
}
