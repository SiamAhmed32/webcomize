import Link from "next/link";
import { notFound } from "next/navigation";
import { slotLabel } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { getEnquiry } from "@/server/enquiries";
import type { MailState } from "@/server/schema";
import { requireOwner } from "@/server/session";
import { Manage, Remove } from "../Manage";
import { readId, when } from "../read";

const mail: Record<MailState, string> = { pending: "Not known", sent: "Sent", failed: "Failed", off: "Not sent, email is not set up" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireOwner();
  const id = readId((await params).id);
  const enquiry = id ? await getEnquiry(id) : null;
  if (!enquiry) notFound();
  const { name, email, message, pains, events } = enquiry;
  const reply = `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(`Your request to ${site.name}`)}`;

  return (
    <>
      <header className="adm-bar">
        <h1>{name}</h1>
        <Link className="adm-button" href="/admin">All enquiries</Link>
        <a className="btn sm" href={reply}>Reply by email</a>
      </header>
      <div className="adm-two">
        <section className="adm-card" aria-label="Enquiry">
          <dl>
            <dt>Email</dt><dd>{email}</dd>
            <dt>Received</dt><dd>{when(enquiry.createdAt)}, Dhaka time</dd>
            <dt>It is mostly</dt><dd>{pains.join(", ") || "Nothing picked"}</dd>
            <dt>A bad day</dt><dd className="adm-text">{message || "Left empty"}</dd>
            <dt>Asked to talk</dt><dd>{slotLabel(enquiry.day, enquiry.time) || "No time picked"}</dd>
            <dt>Email to you</dt><dd>{mail[enquiry.ownerMail]}</dd>
            <dt>Email to them</dt><dd>{mail[enquiry.visitorMail]}</dd>
          </dl>
        </section>
        <div>
          <section className="adm-card" aria-label="Status and notes"><Manage id={id} status={enquiry.status} /></section>
          <section className="adm-card" aria-labelledby="history">
            <h2 id="history">History</h2>
            <ol className="adm-history">
              {events.map((event) => (
                <li key={event.id}>
                  <span>{when(event.createdAt)}</span>
                  <p className="adm-text">{event.kind === "note" ? event.note : `Moved from ${event.fromStatus} to ${event.toStatus}`}</p>
                </li>
              ))}
              <li><span>{when(enquiry.createdAt)}</span><p>Enquiry received</p></li>
            </ol>
          </section>
          <section className="adm-card" aria-label="Delete"><Remove id={id} /></section>
        </div>
      </div>
    </>
  );
}
