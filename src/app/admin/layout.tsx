import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./admin.css";

export const metadata: Metadata = { title: "Inbox", robots: { index: false, follow: false, nocache: true } };

// Decided on each request. Otherwise a build without the admin settings would freeze these pages as 404.
export const dynamic = "force-dynamic";

/* No session check here: layouts are not run again on every navigation. Each page and action does its own. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="adm">{children}</div>;
}
