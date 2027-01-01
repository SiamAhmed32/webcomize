import Link from "next/link";
import type { Work } from "@/data/work";
import { Pic } from "./media";

/** One project in a grid. The whole card is the link. */
export function ProjectCard({ work, level: H = "h3" }: { work: Work; level?: "h2" | "h3" }) {
  return (
    <li className="pc">
      <Link href={`/work/${work.id}`}>
        <span className="pc-pic"><Pic name={`cover-${work.id}`} alt={`${work.name} on screen`} sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 33vw" /></span>
        <H>{work.name}</H>
        <span className="pc-say">{work.title}</span>
        <span className="chips"><i>{work.field}</i><i>{work.kind}</i></span>
      </Link>
    </li>
  );
}
