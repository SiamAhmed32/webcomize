import type { Metadata } from "next";
import { MeetingForm } from "@/components/MeetingForm";
import { JsonLd, Tick } from "@/components/ui";
import { site } from "@/lib/site";

const title = "Contact us about a website, custom software or AI";
const description =
  "Tell Webcomize what is slowing your business down and ask for a time to talk. The first call is free, takes 30 minutes and needs no technical brief.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
};

const next = [
  "Your request is saved in our inbox. If that fails, the form tells you and keeps your text.",
  "We read it and reply to your email address.",
  "If you picked a time, we confirm it or suggest another. Nothing is booked before that.",
  "The first call takes 30 minutes. You talk about your week, and we tell you honestly whether software would help.",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org", "@type": "ContactPage", name: title, description, url: `${site.url}/contact`,
          mainEntity: {
            "@type": "Organization", name: site.name, url: site.url, email: site.email,
            contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, url: `${site.url}/contact` },
          },
        }}
      />
      <section className="page-hero">
        <div className="wrap">
          <h1 data-hero>Tell us about a bad day at work</h1>
          <p data-late>Use your own words. No technical brief needed. The first call is free, and “you do not need software” is a possible answer.</p>
        </div>
      </section>
      <section className="contact" id="contact" aria-labelledby="con-h">
        <div className="wrap two">
          <div className="pitch">
            <h2 id="con-h" data-split>What happens next</h2>
            <ol className="ticks" style={{ gridTemplateColumns: "1fr" }}>
              {next.map((step) => <li key={step} style={{ color: "#fff" }}><Tick /><span>{step}</span></li>)}
            </ol>
            <p className="mail"><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>Bangladesh. Online everywhere else.</p>
          </div>
          <MeetingForm />
        </div>
      </section>
    </>
  );
}
