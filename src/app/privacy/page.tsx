/*
 * A lawyer should review this page before launch. Still to decide: the legal name and address of the
 * business, how long enquiries are kept, the names of the hosting and email providers, how data sent
 * outside the visitor's country is covered, and the date the policy starts.
 */
import type { Metadata } from "next";
import { Ext } from "@/components/ui";
import { site } from "@/lib/site";
import "../insights/reading.css";

export const metadata: Metadata = {
  title: "Privacy policy: what we collect and why",
  description: "What Webcomize stores when you send an enquiry, why we need it, who else handles it and how to have it deleted. No advertising or tracking cookies are used.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="rd-h1">What we keep, and why.</h1>
          <p className="rd-lead">You can read this whole site without telling us who you are. We only hold details that you choose to send.</p>
        </div>
      </section>
      <div className="rd-white">
        <div className="wrap rd-grid">
          <div className="rd-legal">
            <h2>When you send an enquiry</h2>
            <p>The enquiry form stores what you type into it, so that we can reply and prepare for the conversation:</p>
            <ul>
              <li><b>Your name and email address,</b> so we know who to answer.</li>
              <li><b>Your message and the type of problem you picked,</b> so we understand what you need.</li>
              <li><b>The time you would prefer to talk,</b> so we can suggest a call that suits you.</li>
            </ul>
            <p>We may send a confirmation to the address you gave. While we are talking, we may add a status and short notes of our own next to your enquiry.</p>
            <p>Please do not put passwords, card numbers or other people’s private details in the message.</p>

            <h2>Stopping spam</h2>
            <p>When a form is sent, we turn your IP address into a scrambled code, called a salted hash, and keep that code briefly. It lets us notice when one source sends the form again and again. We do not store the address itself with your enquiry.</p>

            <h2>Cookies</h2>
            <p>We do not use advertising or tracking cookies. The site sets one cookie, and only on the private page where the owner of Webcomize signs in. Visitors do not receive it.</p>

            <h2>Who else handles your details</h2>
            <p>Enquiries are sent to us through the company’s email provider, and the site and its records are kept with our hosting services. They handle the information so that the site can work. We do not sell your details or pass them to advertisers.</p>

            <h2>Links to other sites</h2>
            <p>Our booking calendar, social pages and project links lead to websites run by other companies. If you book a call on <Ext href={site.calendar}>our Calendly page</Ext>, Calendly collects what you enter there under its own privacy policy.</p>

            <h2>How long we keep an enquiry</h2>
            <p>We keep it while we are talking to you and for as long as we need a record of the conversation. If you want it removed sooner, ask.</p>

            <h2>Your choices</h2>
            <p>Write to {mail} to see what we hold about you, correct it or have it deleted. Use the same email address you gave us, so we can find the right record. Depending on where you live, you may also have the right to complain to your data protection authority.</p>

            <h2>Changes to this page</h2>
            <p>If the site starts to collect something new, this page will be updated to say so.</p>
          </div>
        </div>
      </div>
    </>
  );
}
