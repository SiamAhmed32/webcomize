import Link from "next/link";
import { services } from "@/data/services";
import { liveWork } from "@/data/work";
import { nav, site, socials } from "@/lib/site";
import { Pic } from "./media";
import { Btn, Ext, Icon } from "./ui";

const extra: [string, string][] = [["/#process", "How we work"], ["/#questions", "Questions"], ["/contact", "Contact"]];

/** Opened and closed by src/motion/enhance.ts. */
export function Header() {
  return (
    <>
      <header className="top">
        <Link className="logo" href="/" aria-label="Webcomize, home"><Pic name="logo-white" alt="Webcomize" sizes="180px" eager /></Link>
        <nav aria-label="Main">{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <Btn href="/contact" look="sm">Book a call</Btn>
        <button className="burger" type="button" aria-expanded="false" aria-controls="menu" data-menu>
          Menu<span aria-hidden="true"><i /><i /></span>
        </button>
      </header>

      <dialog className="menu" id="menu" aria-label="Menu">
        <div className="mtop">
          <span className="logo"><Pic name="logo-white" alt="Webcomize" sizes="180px" /></span>
          <button type="button" className="burger x" data-close>Close<span aria-hidden="true"><i /><i /></span></button>
        </div>
        <div className="mgrid">
          <nav aria-label="Menu" className="mbig">{[...nav, ...extra].map(([href, label]) => <Link key={href} href={href}><span>{label}</span></Link>)}</nav>
          <nav aria-label="Services" className="msvc">
            <h2>What we build</h2>
            {services.map((s) => <Link key={s.id} href={`/services/${s.id}`}><b>{s.name}</b><small>{s.line}</small></Link>)}
          </nav>
          <div className="mwork">
            <h2>Live projects</h2>
            <div className="mview" aria-hidden="true">{liveWork.map((w, i) => <Pic key={w.id} name={`cover-${w.id}`} alt="" className={i ? undefined : "on"} sizes="34vw" eager={!i} />)}</div>
            <ul>{liveWork.map((w, i) => <li key={w.id}><Link href={`/work/${w.id}`} data-view={i}>{w.name}</Link></li>)}</ul>
          </div>
        </div>
        <div className="mfoot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{socials.map((s) => <Ext key={s.name} href={s.url}><Icon name={s.icon} /><span className="sr">{s.name}</span></Ext>)}</p>
        </div>
      </dialog>
    </>
  );
}
