"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

/** Replaces the whole document when the layout itself fails, so it carries its own styles. */
const css = `
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;align-content:center;padding:32px max(5vw,18px);background:#01071a;color:#fff;font:500 18px/1.55 Manrope,system-ui,sans-serif}
h1{margin:0 0 18px;font-size:clamp(34px,6vw,72px);line-height:1.05;letter-spacing:-.045em;font-weight:600}p{margin:0 0 30px;max-width:32em;color:#e4efff}
div{display:flex;flex-wrap:wrap;gap:12px}button,a{display:inline-flex;align-items:center;min-height:54px;padding:0 24px;border:0;border-radius:99px;font:inherit;font-weight:650;text-decoration:none;cursor:pointer}button{background:#fff;color:#06142f}a{background:#ffffff1f;color:#fff}
:focus-visible{outline:3px solid #fff;outline-offset:3px}`;

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <html lang="en">
      <body>
        <title>{`Something went wrong | ${site.name}`}</title>
        <style>{css}</style>
        <main>
          <h1>Something broke on our side.</h1>
          <p>You did nothing wrong. Try the page again. If it still does not open, write to us and we will help you directly.</p>
          <div>
            <button type="button" onClick={() => retry()}>Try again</button>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </main>
      </body>
    </html>
  );
}
