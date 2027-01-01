/*
 * A lawyer should review this page before launch. Still to decide: the legal name and address of the
 * business, which country's law applies, the wording on liability, and the date the terms start.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import "../insights/reading.css";

export const metadata: Metadata = {
  title: "Terms of use for this website",
  description: "The terms for using the Webcomize website, in plain English: what an enquiry means, how project work is agreed, who owns what is shown here and how to reach us.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="rd-h1">The terms, in plain English.</h1>
          <p className="rd-lead">These cover the use of this website. Project work has its own written agreement.</p>
        </div>
      </section>
      <div className="rd-white">
        <div className="wrap rd-grid">
          <div className="rd-legal">
            <h2>Using the site</h2>
            <p>You are welcome to read, share and link to anything here. Please do not try to break the site, get into its private areas, or send spam or harmful files through it.</p>

            <h2>Sending an enquiry</h2>
            <p>An enquiry starts a conversation. It does not commit you to buy anything, and it does not commit us to take on the work. Please give a real email address and only share information you are allowed to share.</p>

            <h2>Project work</h2>
            <p>Before we build anything, we agree a written scope and price with you. That agreement covers payment, ownership, support and confidentiality for your project. If it says something different from this page, the agreement applies.</p>

            <h2>The projects we show</h2>
            <p>Projects marked “Founder’s work” or “Founder experience” come from our founder’s earlier engineering roles. Projects marked “Design concept” are ideas we designed and were not made for a client. Company names, logos and screenshots belong to their owners.</p>

            <h2>The articles</h2>
            <p>Our articles are general advice. They cannot take your situation into account, so check the details before you make a decision that costs money. Rules and charges set by other companies, such as Meta, can change after we write about them.</p>

            <h2>Who owns the content</h2>
            <p>The words, design and code of this website belong to {site.name}, unless we say otherwise. You may quote a short part with a link back. Please ask before you copy more than that.</p>

            <h2>Links and availability</h2>
            <p>Some links lead to websites we do not run, and we are not responsible for what they contain. We try to keep this site correct and online, but we cannot promise that it will always be available or free of mistakes.</p>

            <h2>Questions</h2>
            <p>Write to <a href={`mailto:${site.email}`}>{site.email}</a>. To see what happens to the details you send us, read the <Link href="/privacy">privacy policy</Link>.</p>
          </div>
        </div>
      </div>
    </>
  );
}
