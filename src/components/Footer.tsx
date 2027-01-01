import Link from "next/link";
import { services } from "@/data/services";
import { site, socials } from "@/lib/site";
import { Pic } from "./media";
import { Ext, Icon } from "./ui";

const company = [["/work", "Work"], ["/#process", "How we work"], ["/about", "About"], ["/insights", "Insights"], ["/#questions", "Questions"], ["/contact", "Contact"]];

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cols">
          <p className="tagline">Your business.<br />Built smarter.</p>
          <nav aria-label="Services">
            <h2>Services</h2>
            {services.map((s) => <Link key={s.id} href={`/services/${s.id}`}>{s.name}</Link>)}
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            {company.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <nav aria-label="Social">
            <h2>Follow</h2>
            {socials.map((s) => <Ext key={s.name} href={s.url}><Icon name={s.icon} />{s.name}</Ext>)}
          </nav>
        </div>
        <div className="giant" aria-hidden="true"><Pic name="logo-white" alt="" sizes="100vw" /></div>
        <p className="legal">© 2027 {site.name} <Link href="/privacy">Privacy</Link> <Link href="/terms">Terms</Link> <span>People in our photos are AI-made samples until our own are added.</span></p>
      </div>
    </footer>
  );
}
