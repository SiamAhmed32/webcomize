import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArticleCard } from "@/components/ArticleCover";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Pic } from "@/components/media";
import { ProjectCard } from "@/components/ProjectCard";
import { Arrow, Btn, Ext, Icon, JsonLd, Mark, Tick } from "@/components/ui";
import { demos } from "@/data/demos";
import { images } from "@/data/images";
import { faqs, industries, meetings, messages, roles } from "@/data/home";
import { tools } from "@/data/icons";
import { allArticles } from "@/data/more-articles";
import { services } from "@/data/services";
import { concepts, getWork, liveWork, smallProjects } from "@/data/work";
import { site, socials } from "@/lib/site";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Phones in the moving row: picture, and how far down the page the screen is scrolled. */
const phones: [name: string, project: string, at: number][] = [
  ["coastal", "Coastal Water Technologies", 0], ["broad", "Broad Academy", 0], ["sannai", "Sannai Technology", 0], ["akashbari", "Akashbari Holidays", 0], ["sage", "Sage Academy", 0], ["like", "Like Telecom", 0],
  ["sinamm", "SINAMM Engineering", 0], ["super", "Super Media Bros", 0], ["broad", "Broad Academy", 62], ["lso", "LSO Bar Exam", 34], ["sannai", "Sannai Technology", 38], ["coastal", "Coastal Water Technologies", 30],
];
const servicePics: Record<string, string> = { websites: "cover-sinamm", shops: "cover-sannai", software: "cover-erp", mobile: "cover-broad", ai: "cover-aidesk", rescue: "cover-rescue" };
const meetingPics = ["meet-call", "meet-map", "meet-review", "meet-demo", "meet-hand"];
/** Portraits in the order of the roles after the founder. */
const faces = ["nusrat", "tanvir", "farhana", "rezaul", "maliha", "imran", "sadia", "arif", "tasnim", "nabil", "rumana"];
const people = roles.map((r, i) => ({ ...r, photo: i ? `team-${faces[i - 1]}` : "" })).filter((r) => !r.photo || images[r.photo]);
/** Every live site, so a visitor can test the first number. */
const live = [...liveWork.flatMap((w) => (w.url ? [{ name: w.name, field: w.field, url: w.url }] : [])), ...smallProjects];
const facts = [
  ["10,000+", "products in the largest catalogue", "Coastal Water Technologies, USA"],
  ["37", "courses on one learning platform", "Broad Academy, Bangladesh"],
  ["5", "meetings from first idea to handover", "The first one is free"],
];
const rows = [tools.slice(0, Math.ceil(tools.length / 2)), tools.slice(Math.ceil(tools.length / 2))];

/** A row that moves sideways for ever. The second copy is only there for the loop. */
const Belt = ({ items, back }: { items: typeof tools; back?: boolean }) => (
  <div className={`belt2${back ? " back" : ""}`}>{[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{items.map(([icon, name]) => <li key={icon}><Icon name={icon} />{name}</li>)}</ul>)}</div>
);

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url, email: site.email, slogan: site.slogan, description: site.description, logo: `${site.url}/img/logo-white.webp`, sameAs: socials.map((s) => s.url), areaServed: ["Bangladesh", "United States", "United Kingdom", "Europe", "Australia"], hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.line, url: `${site.url}/services/${s.id}` } })) } },
        { "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": `${site.url}/#org` } },
        { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ] }} />

      <section className="h1st" aria-labelledby="h1">
        <div className="rays" aria-hidden="true"><i /><i /><i /></div>
        <video data-film muted loop playsInline autoPlay preload="metadata" poster="/img/poster-hero.webp" src="/video/hero.mp4#t=2" aria-hidden="true" />
        <div className="wrap">
          <p className="tagp"><i />Websites, software and AI automation</p>
          <h1 id="h1">Stop running your business from your inbox.</h1>
          <p className="h1st-p">We build the website, shop and software that take orders, follow-ups and reports off your plate.</p>
          <div className="acts"><Btn href="/contact" look="white">Book a free call</Btn><Btn href="/work" look="ghost">See our work</Btn></div>
          <ul className="h1st-foot"><li>Based in Bangladesh</li><li>Open to projects from the USA, UK, Europe and Australia</li><li>First call, 30 minutes, free</li></ul>
        </div>
      </section>

      <section className="pr" aria-label="Phone screens from live projects">
        <div className="pr-in"><div className="pr-row">
          {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{phones.map(([id, name, at], i) => <li key={i} className="hp"><Pic name={`tallp-${id}`} alt={n ? "" : `${name} on a phone`} sizes="300px" eager={n === 0 && i < 6} /><style>{`.pr-row li:nth-child(${i + 1}) img{object-position:0 ${at}%}`}</style></li>)}</ul>)}
        </div></div>
      </section>

      <section className="one" aria-labelledby="one-h">
        <div className="wrap split">
          <div>
            <h2 id="one-h">Your day is full of work a system should be doing.</h2>
            <p className="big">Orders in Messenger. Stock in a notebook. Reports at midnight. We find the step that keeps breaking and build around it.</p>
            <ul className="lines"><li><Tick />We watch the real job before we open a laptop.</li><li><Tick />You click through the screens before we build them.</li><li><Tick />One team stays with you from first call to launch day.</li></ul>
            <Btn href="/about">More about us</Btn>
          </div>
          <Pic name="photo-team" alt="A team talking through a project around a table" className="ph-r" />
        </div>
      </section>

      <section className="tl" aria-labelledby="tl-h">
        <h2 id="tl-h">Built with tools your next developer will know too.</h2>
        <Belt items={rows[0]} /><Belt items={rows[1]} back />
      </section>

      <section className="fm" aria-label="Moving wall of live projects">
        <video data-film muted loop playsInline autoPlay preload="none" poster="/img/poster-wall.webp" src="/video/wall.mp4" aria-hidden="true" />
        <p>Ten live products. Shops, schools, travel, auctions and engineering.</p>
      </section>

      <section className="wk" id="work" aria-labelledby="wk-h">
        <div className="wrap">
          <div className="sh"><h2 id="wk-h">Real projects. Open them and click around.</h2><div><p>Eight products built by our founder, from a pump catalogue in Florida to a coaching centre in Dhaka.</p><Btn href="/work">View all projects</Btn></div></div>
          <div className="stk">
            {liveWork.map((w, i) => (
              <article key={w.id} style={{ "--c": w.color, "--i": i } as CSSProperties}>
                <Link href={`/work/${w.id}`} className="stk-pic" tabIndex={-1} aria-hidden="true"><Pic name={`cover-${w.id}`} alt="" eager={i < 2} /></Link>
                <div className="stk-say">
                  <Mark className="stk-w" />
                  <p className="chips"><i>{w.field}</i><i>{w.kind}</i></p>
                  <h3>{w.name}</h3>
                  <p className="stk-h">{w.title}</p>
                  <p>{w.text}</p>
                  <div className="acts"><Btn href={`/work/${w.id}`} look="white sm">Read the story</Btn>{w.url && <Ext href={w.url} className="btn line sm">Visit site<Arrow /></Ext>}</div>
                </div>
              </article>
            ))}
          </div>
          <div className="sh sh2"><h2>Product ideas we have drawn and tested.</h2><div><p>Concepts, and systems from earlier roles redrawn with sample data.</p></div></div>
          <ul className="pcs">{concepts.map((w) => <ProjectCard key={w.id} work={w} />)}</ul>
          <ul className="pcs pcs2">
            {smallProjects.map((p) => <li className="pc" key={p.name}><Ext href={p.url}><span className="pc-pic"><Pic name={p.shot.replace("site-", "cover-")} alt={`${p.name} website`} sizes="(max-width: 599px) 100vw, 33vw" /></span><h3>{p.name}</h3><span className="pc-say">{p.text}</span><span className="chips"><i>{p.field}</i><i>Live site</i></span></Ext></li>)}
          </ul>
        </div>
      </section>

      <section className="st2" id="inbox" aria-labelledby="st2-h">
        <div className="st2-pic">
          <Pic name="photo-late" alt="A shop owner answering messages on a phone late at night" sizes="(max-width: 899px) 100vw, 50vw" />
          <div className="bub" aria-hidden="true"><div>{[0, 1].map((n) => <ul key={n}>{messages.map(([q]) => <li key={q}>{q}</li>)}</ul>)}</div></div>
        </div>
        <div className="st2-say">
          <h2 id="st2-h">“Price?” at 2 am is a sale. Let the shop answer it.</h2>
          <p className="big">Customers ask the same twelve things all day. A good shop shows the price, the size and the delivery date, takes the payment, and tells you what to pack.</p>
          <div className="ords" aria-hidden="true"><div>{[0, 1].map((n) => <ul key={n}>{messages.map(([q, item, state]) => <li key={q}><small>{q}</small><b>{item}</b><span>{state}</span></li>)}</ul>)}</div></div>
          <Btn href="/services/shops" look="white">How a shop fixes this</Btn>
        </div>
      </section>

      <section className="sv" id="services" aria-labelledby="sv-h">
        <div className="wrap">
          <div className="sh"><h2 id="sv-h">Pick the problem. We bring the system.</h2><div><p>Six ways we help. Most clients start with one and add the next when it earns its place.</p><Btn href="/services" look="white">All services</Btn></div></div>
          <div className="sv-in">
            <div className="sv-show" aria-hidden="true">{services.map((s) => <Pic key={s.id} name={servicePics[s.id]} alt="" sizes="(max-width: 899px) 1px, 48vw" />)}</div>
            <ul className="svs">
              {services.map((s) => (
                <li key={s.id}><Link href={`/services/${s.id}`}>
                  <Pic name={servicePics[s.id]} alt="" sizes="(max-width: 599px) 82vw, (max-width: 899px) 50vw, 1px" />
                  <h3>{s.name}<span className="go-c"><Arrow /></span></h3>
                  <p>{s.line}</p>
                  <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
                </Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ai2" id="ai" aria-labelledby="ai-h">
        <div className="ai2-top">
          <video data-film muted loop playsInline autoPlay preload="none" poster="/img/poster-gem.webp" src="/video/gem.mp4" aria-hidden="true" />
          <h2 id="ai-h"><span>Answers at 2 am.</span> <span>Asks before it acts.</span></h2>
        </div>
        <div className="wrap">
          <p className="big ai2-p">AI is good at the part of the job nobody misses: reading, sorting, drafting and reminding. You stay in charge of the part that matters.</p>
          <div className="ai-demo">
            {demos.map((d, i) => <input key={d.tab} type="radio" name="demo" id={`demo${i}`} defaultChecked={i === 0} className="sr" />)}
            <div className="ai-tabs">{demos.map((d, i) => <label key={d.tab} htmlFor={`demo${i}`}>{d.tab}</label>)}</div>
            {demos.map((d) => (
              <div className="ai-pane" key={d.tab}>
                <div className="ai-talk">{d.talk.map(([who, text]) => <p key={text} className={who}>{text}</p>)}</div>
                <div className="ai-rec">
                  <h3>{d.title}</h3>
                  <dl>{d.rec.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                  <p role="status">{d.ask}</p>
                  <div className="acts"><button type="button" className="btn sm" data-say={d.yes}>Approve</button><button type="button" className="btn line sm" data-say={d.no}>Change it</button></div>
                </div>
              </div>
            ))}
            <p className="fine">Sample conversations. Try the buttons.</p>
          </div>
        </div>
      </section>

      <section className="fc" aria-labelledby="fc-h">
        <div className="wrap">
          <h2 id="fc-h">Things you can check for yourself.</h2>
          <div className="fc-top">
            <p className="fc-ten"><b>{live.length}</b><span>live sites you can open today</span></p>
            <ul className="fc-live">{live.map((w) => <li key={w.url}><Ext href={w.url}><b>{w.name}</b><small>{w.field}</small><Arrow /></Ext></li>)}</ul>
          </div>
          <ul className="fc-more">{facts.map(([n, t, s]) => <li key={t}><b>{n}</b><span>{t}</span><small>{s}</small></li>)}</ul>
        </div>
      </section>

      <section className="in2" id="industries" aria-labelledby="in-h">
        <div className="wrap sh"><h2 id="in-h">We learn your trade before we touch your screen.</h2><div><p>A warehouse, a clinic and a kitchen break in different places. We ask about yours first.</p><p className="arrs"><button type="button" data-go="-1" data-rail="rail" aria-label="Previous industries"><Arrow /></button><button type="button" data-go="1" data-rail="rail" aria-label="Next industries"><Arrow /></button></p></div></div>
        <ul className="rail2" id="rail" tabIndex={0} aria-label="Industries">
          {industries.filter((x) => images[`industry-${x.id}`]).map((x) => <li key={x.id}><Link href={`/work/${x.work}`}><Pic name={`industry-${x.id}`} alt="" sizes="(max-width: 599px) 78vw, 420px" /><div><h3>{x.name}</h3><p>{x.say}</p><small>{x.does}</small><span className="in-go">See {getWork(x.work)?.name}<Arrow /></span></div></Link></li>)}
        </ul>
        <div className="wrap" aria-hidden="true"><p className="in-bar"><i /></p></div>
      </section>

      <section className="ms" id="process" aria-labelledby="ms-h">
        <div className="wrap">
          <div className="sh"><h2 id="ms-h">Five meetings. No surprises in any of them.</h2><div><p>You always know what is next, what it costs and what you will walk away with.</p></div></div>
          <ol className="mss">
            {meetings.map((m, i) => <li key={m.name}><Pic name={meetingPics[i]} alt="" sizes="(max-width: 599px) 100vw, 50vw" /><div><p className="chips"><i>{m.len}</i><i>{m.who}</i></p><h3>{m.name}</h3><p>{m.get}</p><p className="out"><Tick />{m.out}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="tm" aria-labelledby="tm-h">
        <div className="wrap">
          <div className="sh"><h2 id="tm-h">The people your project needs, in one room.</h2><div><p>Design, engineering, testing and support work on the same board, so nothing gets lost between companies.</p><div className="acts"><Btn href="/about" look="white">Meet the team</Btn><p className="arrs"><button type="button" data-go="-1" data-rail="team" aria-label="Previous people"><Arrow /></button><button type="button" data-go="1" data-rail="team" aria-label="Next people"><Arrow /></button></p></div></div></div>
        </div>
        <ul className="tms" id="team" tabIndex={0} aria-label="Roles on a project">
          {people.map((r) => <li key={r.role} className={r.photo ? undefined : "tm-f"}>{r.photo ? <Pic name={r.photo} alt="" sizes="(max-width: 599px) 62vw, 320px" /> : <Mark />}<div><h3>{r.role}</h3><p>{r.note}</p></div></li>)}
        </ul>
        <div className="wrap">
          <p className="fine">Portraits are AI-made samples until our team photos are added.</p>
        </div>
      </section>

      <section className="nw" aria-labelledby="nw-h">
        <div className="wrap">
          <div className="sh"><h2 id="nw-h">Read this before you hire anyone.</h2><div><p>Plain answers to the questions owners ask us most, including when not to build.</p><Btn href="/insights">All insights</Btn></div></div>
          <ul className="nws">{allArticles.slice(0, 3).map((a) => <ArticleCard key={a.id} article={a} level="h3" />)}</ul>
        </div>
      </section>

      <section className="fq" id="questions" aria-labelledby="fq-h">
        <div className="wrap fq-in">
          <div><h2 id="fq-h">Questions, answered straight.</h2><Faq items={faqs} /></div>
          <aside><Mark /><p className="fq-t">Something keeps going wrong? Tell us.</p><Btn href="/contact" look="white wide">Book a free call</Btn><p>Prefer email?<br /><a href={`mailto:${site.email}`}>{site.email}</a></p></aside>
        </div>
      </section>

      <Cta title="Tell us about your worst working day." text="Use your own words. The first call is 30 minutes and free, and “you do not need software” is a possible answer." />
    </>
  );
}
