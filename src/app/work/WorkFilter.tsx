"use client";

import { useRef, useState, type ReactNode } from "react";

/**
 * Shows only the projects of one type. `kinds` maps a project link to its type, so the
 * list itself stays server-rendered and everything is visible without JavaScript.
 */
export function WorkFilter({ kinds, children }: { kinds: Record<string, string>; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");
  const [count, setCount] = useState(0);
  const all = Object.keys(kinds).length;
  const names = [...new Set(Object.values(kinds))];

  function pick(name: string) {
    let shown = 0;
    root.current?.querySelectorAll<HTMLElement>("section").forEach((section) => {
      let here = 0;
      section.querySelectorAll("li").forEach((item) => {
        const link = [...item.querySelectorAll("a")].find((a) => kinds[a.getAttribute("href") ?? ""]);
        if (!link) return;
        item.hidden = name !== "" && kinds[link.getAttribute("href") ?? ""] !== name;
        if (!item.hidden) here++;
      });
      section.hidden = here === 0;
      shown += here;
    });
    setActive(name);
    setCount(shown);
  }

  return (
    <>
      <div className="wk-bar">
        <div className="wrap">
          <div role="group" aria-label="Show projects by type">
            {["", ...names].map((name) => (
              <button key={name} type="button" aria-pressed={active === name} onClick={() => pick(name)}>{name || "Everything"}</button>
            ))}
          </div>
          <p role="status">{active ? `${count} of ${all} projects` : `${all} projects`}</p>
        </div>
      </div>
      <div ref={root} className={active ? "wk-some" : undefined}>{children}</div>
    </>
  );
}
