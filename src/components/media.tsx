import Image from "next/image";
import { images } from "@/data/images";
import { scenes } from "@/data/scenes";
import type { SceneId, Work } from "@/data/work";

type PicProps = { name: string; alt: string; className?: string; sizes?: string; eager?: boolean };

/** A picture from public/img, by file name without the extension. */
export function Pic({ name, alt, className, sizes = "(max-width: 900px) 100vw, 55vw", eager }: PicProps) {
  const [width, height] = images[name] ?? [1600, 900];
  return <Image src={`/img/${name}.webp`} alt={alt} width={width} height={height} sizes={sizes} className={className} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />;
}

/** Shows the full page scrolling inside its frame when a long capture exists. */
function Viewport({ name, alt, sizes }: PicProps) {
  const long = name.replace(/^site-/, "tall-").replace(/^phone-/, "tallp-");
  return <div className="vp">{long !== name && images[long] ? <Pic name={long} alt={alt} className="pan" sizes={sizes} /> : <Pic name={name} alt={alt} sizes={sizes} />}</div>;
}

export function BrowserFrame({ name, host, alt }: { name: string; host: string; alt: string }) {
  return (
    <div className="bw">
      <p aria-hidden="true">
        <i /><i /><i />
        <span>{host}</span>
      </p>
      <Viewport name={name} alt={alt} sizes="(max-width: 900px) 100vw, 50vw" />
    </div>
  );
}

export function PhoneFrame({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="pf">
      <div className="st" aria-hidden="true">
        <b>9:41</b>
        <i />
        <svg viewBox="0 0 62 14">
          <path d="M1 9h3v4H1zM6 6.500h3V13H6zM11 4h3v9h-3zM16 1h3v12h-3z" />
          <path d="M33 3.200c2.600 0 5 1 6.700 2.700l1.200-1.200A11.300 11.300 0 0 0 33 1.400c-3.100 0-5.900 1.200-7.900 3.300l1.200 1.200A9.600 9.600 0 0 1 33 3.200zm0 4c1.500 0 2.900.6 3.900 1.600l1.200-1.300A7.400 7.400 0 0 0 33 5.400c-2 0-3.800.8-5.100 2.100l1.200 1.300C30.100 7.800 31.500 7.200 33 7.200zm0 3.300L35 12.700 33 14l-2-1.300z" />
          <rect x="45" y="2" width="14" height="9.500" rx="2.500" />
          <rect x="59.800" y="5" width="1.500" height="3.500" rx=".7" />
        </svg>
      </div>
      <Viewport name={name} alt={alt} sizes="(max-width: 900px) 60vw, 25vw" />
    </div>
  );
}

/** Scenes that also exist as a full device mock-up. */
const mockups: Partial<Record<SceneId, string>> = { ai: "cover-aidesk", build: "cover-construction", dental: "cover-dental", dealer: "cover-wholesale", rescue: "cover-rescue" };

export function Scene({ id }: { id: SceneId }) {
  const picture = mockups[id];
  if (picture) return <Pic name={picture} alt="" className="mock" />;
  return <div className={scenes[id].cls} aria-hidden="true" dangerouslySetInnerHTML={{ __html: scenes[id].html }} />;
}

/** The picture side of a project, in the layout that suits it. */
export function Show({ work, plain }: { work: Work; plain?: boolean }) {
  const { name, shot, phone, look, host = "" } = work;
  if (look === "tri" && phone && !plain)
    return (
      <div className="tri">
        <PhoneFrame name={phone} alt={`${name} on a phone`} />
        <PhoneFrame name={phone} alt="" />
        <PhoneFrame name={phone} alt="" />
      </div>
    );
  if (shot)
    return (
      <div className={`duo${look === "bleed" ? " bleed" : ""}${phone ? "" : " solo"}`}>
        <BrowserFrame name={shot} host={host} alt={`${name} website on a computer`} />
        {phone && <PhoneFrame name={phone} alt={`${name} website on a phone`} />}
      </div>
    );
  if (work.img) return <Pic name={work.img} alt={`${name}, ${work.field.toLowerCase()} design concept`} />;
  return work.scene ? <Scene id={work.scene} /> : null;
}
