import type { CSSProperties } from "react";
import { PhoneFrame, Pic } from "@/components/media";
import { images } from "@/data/images";
import type { Shot } from "./shots";

const pc = (n: number) => `${+(n * 100).toFixed(3)}%`;

/** Shows one piece of a picture, scaled to fill the tile. */
function CloseUp({ pic, box: [x, y, w, h], text, wide }: Shot) {
  const [iw] = images[pic];
  const zoom = iw / w;
  return (
    <figure className={wide ? "wk-cl wk-cl-w" : "wk-cl"}>
      <div style={{ "--r": w / h, "--w": pc(zoom), "--x": pc(-x / w), "--y": pc(-y / h) } as CSSProperties}>
        <Pic name={pic} alt={text} sizes={`(max-width: 599px) ${Math.round(zoom * (wide ? 160 : 94))}vw, ${Math.round(zoom * (wide ? 90 : 45))}vw`} />
      </div>
      <figcaption>{text}</figcaption>
    </figure>
  );
}

export const CloseUps = ({ shots }: { shots: Shot[] }) => (
  <div className="wk-cls">{shots.map((s) => <CloseUp key={s.text} {...s} />)}</div>
);

/** Several phones, each stopped at a different part of the same long capture. */
export function Phones({ name, id, starts }: { name: string; id: string; starts: number[] }) {
  return (
    <div className={`wk-phs wk-phs-${starts.length}`}>
      {starts.map((y, i) => (
        <div key={y} style={{ "--at": y / images[`tallp-${id}`][0] } as CSSProperties}>
          <PhoneFrame name={`phone-${id}`} alt={i ? "" : `${name} on a phone, in ${starts.length} parts`} />
        </div>
      ))}
    </div>
  );
}

/** A large browser window. The page inside moves as the visitor scrolls, where the browser can do that. */
export function LongPage({ name, id, host, start }: { name: string; id: string; host: string; start: number }) {
  return (
    <div className="wk-track">
      <div className="wk-stick">
        <div className="bw">
          <p aria-hidden="true"><i /><i /><i /><span>{host}</span></p>
          <div className="wk-win" style={{ "--from": start / images[`tall-${id}`][0] } as CSSProperties}>
            <Pic name={`tall-${id}`} alt={`Long capture of the ${name} home page`} sizes="(max-width: 1440px) 92vw, 1300px" />
          </div>
        </div>
      </div>
    </div>
  );
}
