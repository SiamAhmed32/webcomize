import { site } from "@/lib/site";
import { Pic } from "./media";
import { Btn, Mark } from "./ui";

/** Closing call to action, shared by every page. */
export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="wrap">
        <div className="cta-box">
          <div className="cta-say">
            <h2 id="cta-h">{title}</h2>
            <p>{text}</p>
            <div className="acts"><Btn href="/contact" look="white">Book a free call</Btn></div>
            <p className="cta-mail">Prefer to write? <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div className="cta-pic"><Pic name="photo-table" alt="A project team around a table" sizes="(max-width: 899px) 100vw, 50vw" /><Mark /></div>
        </div>
      </div>
    </section>
  );
}
