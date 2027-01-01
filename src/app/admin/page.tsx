import Link from "next/link";
import { slotLabel, statuses } from "@/lib/enquiry";
import { listEnquiries } from "@/server/enquiries";
import { requireOwner } from "@/server/session";
import { signOut } from "./actions";
import { filterQuery, readFilter, when, type Query } from "./read";

export default async function InboxPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requireOwner();
  const { status, search, page: asked } = readFilter(await searchParams);
  const { items, counts, all, page, pages } = await listEnquiries({ status, search, page: asked });

  return (
    <>
      <header className="adm-bar">
        <h1>Enquiries</h1>
        <a className="adm-button" href={`/admin/export${filterQuery({ status, search })}`} download>Export CSV</a>
        <form action={signOut}><button className="adm-button" type="submit">Sign out</button></form>
      </header>

      <form className="adm-search" role="search" action="/admin">
        {status && <input type="hidden" name="status" value={status} />}
        <label className="sr" htmlFor="q">Search name, email, message and notes</label>
        <input id="q" name="q" type="search" defaultValue={search} placeholder="Search name, email, message, notes" maxLength={100} />
        <button className="adm-button" type="submit">Search</button>
        {search && <Link className="adm-button" href={`/admin${filterQuery({ status })}`}>Clear</Link>}
      </form>

      <nav className="adm-tabs" aria-label="Status">
        <Link href={`/admin${filterQuery({ search })}`} aria-current={status ? undefined : "page"}>all <b>{all}</b></Link>
        {statuses.map((name) => (
          <Link key={name} href={`/admin${filterQuery({ status: name, search })}`} aria-current={status === name ? "page" : undefined}>{name} <b>{counts[name]}</b></Link>
        ))}
      </nav>

      {items.length ? (
        <ul className="adm-list">
          {items.map((item) => (
            <li key={item.id}>
              <Link href={`/admin/${item.id}`}>
                <span className="adm-who"><b>{item.name}</b><span>{item.email}</span></span>
                <span className="adm-say">{item.message || item.pains.join(", ") || "No message"}</span>
                <span className="adm-meta">
                  <span className={`adm-status adm-${item.status}`}>{item.status}</span>
                  <span>{when(item.createdAt)}</span>
                  {(item.day || item.time) && <span>Asked for {slotLabel(item.day, item.time)}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="adm-empty">{search || status ? "Nothing matches." : "No enquiries yet. New ones appear here."}</p>
      )}

      {pages > 1 && (
        <nav className="adm-pages" aria-label="Pages">
          {page > 1 && <Link className="adm-button" href={`/admin${filterQuery({ status, search, page: page - 1 })}`}>Newer</Link>}
          <span>Page {page} of {pages}</span>
          {page < pages && <Link className="adm-button" href={`/admin${filterQuery({ status, search, page: page + 1 })}`}>Older</Link>}
        </nav>
      )}
    </>
  );
}
