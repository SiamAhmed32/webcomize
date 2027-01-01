"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";
import "./insights/reading.css";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <section className="page-hero">
      <div className="wrap" role="alert">
        <h1 className="rd-h1">Something broke on our side.</h1>
        <p className="rd-lead">You did nothing wrong. Try the page again. If it still does not open, write to us and we will help you directly.</p>
        <div className="rd-links">
          <button type="button" className="btn white" onClick={() => retry()}>Try again</button>
          <a className="btn ghost" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </section>
  );
}
