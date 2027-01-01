import type { Metadata } from "next";
import { Btn } from "@/components/ui";
import "./insights/reading.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1 className="rd-h1">That page is not here.</h1>
        <p className="rd-lead">The link may be old, or a letter may be missing from the address. One of these will probably get you where you were going.</p>
        <div className="rd-links">
          <Btn href="/" look="white">Go to the home page</Btn>
          <Btn href="/services" look="ghost">See what we build</Btn>
          <Btn href="/work" look="ghost">Look at the work</Btn>
          <Btn href="/insights" look="ghost">Read the articles</Btn>
          <Btn href="/contact" look="ghost">Ask us directly</Btn>
        </div>
      </div>
    </section>
  );
}
