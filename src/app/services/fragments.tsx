import type { ReactNode } from "react";
import { PhoneFrame, Pic } from "@/components/media";
import { Mark, Tick } from "@/components/ui";
import "./fragments.css";

/*
 * Small pieces of screen drawn in HTML, one for each thing a service includes.
 * Every name and amount is made up, and each group is shown under a "Drawn examples" note.
 * They are pictures, not controls: the wrapper is aria-hidden and nothing in here can be focused.
 */
type Tint = "g" | "y" | "r" | "b" | "n";
const Pill = ({ t = "n", children }: { t?: Tint; children: ReactNode }) => <i className={`fr-pill ${t}`}>{children}</i>;
const Card = ({ children, c = "" }: { children: ReactNode; c?: string }) => <div className={`fr-card ${c}`}>{children}</div>;
const Head = ({ a, b }: { a: string; b?: ReactNode }) => <div className="fr-head"><b>{a}</b>{b && <span>{b}</span>}</div>;
const Row = ({ a, b, end }: { a: string; b?: string; end?: ReactNode }) => <div className="fr-row"><span><b>{a}</b>{b && <small>{b}</small>}</span>{end}</div>;
const Field = ({ l, children, on }: { l: string; children: ReactNode; on?: boolean }) => <div className={`fr-field${on ? " on" : ""}`}><small>{l}</small><span>{children}{on && <u />}</span></div>;
const Key = ({ children, c = "" }: { children: ReactNode; c?: string }) => <span className={`fr-key ${c}`}>{children}</span>;
const Say = ({ children, out }: { children: ReactNode; out?: boolean }) => <p className={`fr-say${out ? " fr-mine" : ""}`}>{children}</p>;
const Note = ({ a, b, at = "now", c = "" }: { a: string; b: string; at?: string; c?: string }) => <div className={`fr-note ${c}`}><i><Mark /></i><span><b>{a}</b>{b}</span><small>{at}</small></div>;
const Switch = ({ off }: { off?: boolean }) => <i className={`fr-switch${off ? " off" : ""}`} />;
const To = ({ c = "" }: { c?: string }) => <svg className={`fr-to ${c}`} viewBox="0 0 48 24"><path d="M2 12h42M34 3l10 9-10 9" /></svg>;
const Track = ({ steps, at }: { steps: string[]; at: number }) => <ol className="fr-track">{steps.map((s, i) => <li key={s} className={i < at ? "d" : i === at ? "n" : ""}>{s}</li>)}</ol>;
const Phone = ({ children, c = "" }: { children: ReactNode; c?: string }) => <div className={`fr-phone ${c}`}><i />{children}</div>;

type Size = "s" | "m" | "l" | "xl" | "tall";
type Tone = "white" | "blue" | "night" | "ice";
/** Which part goes where: index in `included`, width, colour. */
export type Tile = [part: number, size: Size, tone: Tone];

export const tiles: Record<string, Tile[]> = {
  websites: [[0, "l", "ice"], [2, "tall", "blue"], [1, "s", "night"], [3, "s", "white"], [4, "m", "white"], [5, "m", "ice"]],
  shops: [[1, "s", "night"], [0, "l", "white"], [2, "s", "ice"], [4, "s", "white"], [5, "s", "blue"], [3, "xl", "night"]],
  software: [[1, "xl", "blue"], [0, "m", "white"], [4, "m", "night"], [2, "s", "ice"], [3, "s", "white"], [5, "s", "ice"]],
  mobile: [[0, "tall", "blue"], [1, "s", "white"], [2, "s", "night"], [3, "s", "ice"], [4, "s", "blue"], [5, "xl", "white"]],
  ai: [[2, "s", "night"], [0, "l", "white"], [3, "m", "ice"], [4, "m", "white"], [1, "l", "blue"], [5, "s", "night"]],
  rescue: [[1, "l", "ice"], [0, "s", "night"], [2, "s", "white"], [3, "l", "blue"], [4, "m", "white"], [5, "m", "night"]],
};

export const fragments: Record<string, ReactNode[]> = {
  websites: [
    <div className="fr-qa" key="0">
      {[["How much is it?", "Prices", "From one room to a whole floor"], ["Have you done this before?", "Finished work", "Photos, place and year"], ["Where are you?", "Contact", "Map, hours and a phone number"]].map(([q, a, s]) => (
        <div key={a}><Say>{q}</Say><To /><Card><Row a={a} b={s} /></Card></div>
      ))}
    </div>,
    <Card key="1"><Head a="Edit a price" b="Signed in as Office" /><Field l="Service">Yearly lift service</Field><Field l="Price" on>৳ 18,500</Field><div className="fr-end"><Key>Save</Key><span className="fr-ok"><Tick />Live on the site</span></div></Card>,
    <div className="fr-device" key="2"><PhoneFrame name="phone-sage" alt="" /></div>,
    <Card key="3"><div className="fr-find"><svg viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500" /><path d="M15.500 15.500L21 21" /></svg>lift repair in Chattogram<u /></div><div className="fr-hit"><small>yourcompany.com › services</small><b>Lift repair and yearly service</b><span>What we check, what it costs and how to book a visit.</span></div></Card>,
    <div className="fr-pair" key="4"><Card><Head a="Ask for a quote" /><Field l="What do you need?">Office fit-out, 2 floors</Field><Field l="Phone">01700 000000</Field><Key c="wide">Send</Key></Card><Note c="over" a="New enquiry for Estimating" b="Office fit-out, 2 floors. Wants a call after 4." /></div>,
    <div className="fr-move" key="5">{[["/page.php?id=12", "/lift-repair"], ["/gallery-new-2", "/finished-work"], ["/contact_us.html", "/contact"]].map(([a, b]) => <div key={a}><s>{a}</s><To /><b>{b}</b><Tick /></div>)}</div>,
  ],
  shops: [
    <div className="fr-shelf" key="0"><p><Pill t="b">All</Pill><Pill>Earphones</Pill><Pill>Chargers</Pill><Pill>Cables</Pill></p><div><Pic name="tall-sannai" alt="" sizes="(max-width: 899px) 100vw, 900px" /></div><small>Product rows from the Sannai website</small></div>,
    <Card key="1"><Head a="Pay for your order" b="৳ 2,450" />{["Mobile wallet", "Card", "Cash on delivery"].map((p, i) => <div className={`fr-pick${i === 2 ? " on" : ""}`} key={p}><i />{p}</div>)}<Key c="wide">Place order</Key></Card>,
    <Card key="2"><Row a="Linen panjabi, M" b="8 on the shelf" end={<Pill t="g">In stock</Pill>} /><Row a="Tea set, 6 pieces" b="1 on the shelf" end={<Pill t="y">Last one</Pill>} /><Row a="Leather wallet" b="0 on the shelf" end={<Pill t="r">Sold out</Pill>} /></Card>,
    <div className="fr-orders" key="3">{[["1186", "Desk lamp, brass", 3], ["1187", "Hoodie, black, L", 2], ["1188", "Bedsheet, king", 1]].map(([n, p, at]) => <Card key={n}><Row a={`Order ${n}`} b={String(p)} /><Track steps={["Paid", "Packed", "On its way", "Delivered"]} at={Number(at)} /></Card>)}</div>,
    <Card key="4"><Head a="Door hinge, 4 inch" b="North Star Hardware" /><div className="fr-price"><s>৳ 210</s><b>৳ 164</b><Pill t="g">Your price</Pill></div><Key c="wide">Repeat last month’s order</Key></Card>,
    <Card key="5"><Head a="Offers" /><Row a="Winter sale, 10% off" b="Ends on Friday" end={<Switch />} /><Row a="Free delivery" b="Orders over ৳ 1,500" end={<Switch />} /><Row a="Buy two, get one" b="Not started" end={<Switch off />} /></Card>,
  ],
  software: [
    <Card key="0"><Head a="Order 1186" b="Rahim Traders" /><Row a="Order" b="20 ceiling fans, 60 switch boards" end={<Pill t="g">Entered once</Pill>} /><Row a="Delivery" b="Thursday, before noon" end={<Pill t="b">Planned</Pill>} /><Row a="Invoice" b="Made from the order" end={<Pill t="y">To send</Pill>} /></Card>,
    <div className="fr-roles" key="1">
      <Card><Head a="Warehouse" b="Today" /><Row a="Pack 20 ceiling fans" b="Shelf C, order 1186" end={<Pill t="y">To pack</Pill>} /><Row a="Pack 60 switch boards" b="Shelf A, order 1186" end={<Pill t="g">Packed</Pill>} /></Card>
      <Card c="up"><Head a="Owner" b="Order 1186" /><Track steps={["Agreed", "Packed", "Billed", "Paid"]} at={1} /><Row a="Leaves on Thursday" b="Rahim Traders" end={<Pill t="g">On time</Pill>} /></Card>
      <Card><Head a="Accounts" b="To bill" /><Row a="Rahim Traders" b="Order 1186" end={<Pill t="b">Ready</Pill>} /><Row a="City Dental" b="Order 1179" end={<Pill t="g">Paid</Pill>} /></Card>
    </div>,
    <Card key="2"><Head a="Extra cable, order 1186" /><ol className="fr-log"><li><b>Asked for</b><span>Site supervisor, Mon 9:20</span></li><li><b>Cost added</b><span>Purchasing, Mon 11:05</span></li><li className="on"><b>Approved</b><span>Manager, Mon 11:40</span></li></ol></Card>,
    <Card key="3"><Head a="Supplier page" b="Order 1179" /><div className="fr-drop"><b>Delivery note.pdf</b><i /><span>Uploaded by the supplier</span></div><Row a="Your payment" b="Due on the 14th" end={<Pill t="b">Planned</Pill>} /></Card>,
    <Card key="4"><Head a="Orders waiting, by step" b="This week" /><div className="fr-bars">{[["To pack", 38], ["To bill", 62], ["To deliver", 90], ["Late", 24]].map(([n, h]) => <span key={n}><i style={{ height: `${h}%` }} />{n}</span>)}</div></Card>,
    <div className="fr-sheet" key="5"><div>{["Rahim Traders", "RAHIM TRDRS", "Rahim Traders ltd", "City Dental", "city dental "].map((n) => <s key={n}>{n}</s>)}</div><To c="down" /><Card><Row a="Rahim Traders" end={<Tick />} /><Row a="City Dental" end={<Tick />} /></Card></div>,
  ],
  mobile: [
    <Phone key="0"><small>Stop 2 of 6</small><b className="fr-big">House 24, Road 7</b><p>Two parcels. Collect cash at the door.</p><div className="fr-map"><svg viewBox="0 0 240 150"><path className="r" d="M-6 40h252M-6 104h252M58-6v162M168-6v162M104 40v64" /><path className="w" d="M20 128V104H104V40H198" /><circle cx="198" cy="40" r="11" /></svg></div><Key c="wide huge">Delivered</Key><Key c="wide pale">Nobody home</Key></Phone>,
    <div className="fr-two" key="1">{["iPhone", "Android"].map((n) => <Phone key={n} c={n === "Android" ? "dot" : ""}><small>{n}</small><b>Today’s jobs</b><Pill t="b">City Dental</Pill><Pill>Green View School</Pill></Phone>)}</div>,
    <Card key="2"><div className="fr-off"><svg viewBox="0 0 24 24"><path d="M3 9a13 13 0 0 1 18 0M6.500 12.800a8 8 0 0 1 11 0M10 16.500a3 3 0 0 1 4 0M4 3l16 18" /></svg><b>No signal</b><Pill t="y">Working offline</Pill></div><Row a="Site photo, stair 2" b="Saved on this phone" end={<Tick />} /><Row a="Checklist, floor 3" b="Saved on this phone" end={<Tick />} /></Card>,
    <Card key="3"><div className="fr-proof"><Pic name="industry-construction" alt="" sizes="240px" /><div><small>Signed by the site manager</small><svg viewBox="0 0 200 80"><path d="M8 56c18-40 34-48 32-22-2 20-14 30-8 32 10 3 18-34 30-34 8 0-6 26 4 26 9 0 12-22 22-22 7 0-2 20 8 20 14 0 18-32 34-34 12-1-6 34 8 34 16 0 26-14 54-20" /></svg></div></div><Row a="Delivery to site" b="Photo and signature attached" end={<Tick />} /></Card>,
    <div className="fr-lock" key="4"><b>9:41</b><Note a="Your 11:00 moved to 2:00" b="City Dental asked for the afternoon." /><Note a="Site photo approved" b="Stair 2 can be closed up." at="8:55" /></div>,
    <div className="fr-sync" key="5"><Phone><small>On the phone</small><b>House 24, Road 7</b><Key c="wide">Delivered</Key></Phone><To /><Card><Head a="Office, today’s deliveries" b="Changes by itself" /><Row a="House 24, Road 7" b="Cash collected, photo attached" end={<Pill t="g">Delivered</Pill>} /><Row a="City Dental" b="Signature needed" end={<Pill t="b">On the way</Pill>} /><Row a="Green View School" b="3 boxes, back gate" end={<Pill>Next</Pill>} /></Card></div>,
  ],
  ai: [
    <Card key="0"><Head a="Messages" b="Newest first" />{([["WhatsApp", "Can I move my delivery to Friday?", "Order 1186", "g"], ["Messenger", "Do you have it in black?", "New customer", "b"], ["Email", "Invoice for last month", "Rahim Traders", "n"], ["WhatsApp", "Size L hobe?", "Order 1187", "g"]] as [string, string, string, Tint][]).map(([c, m, w, t]) => <Row key={m} a={m} b={w} end={<Pill t={t}>{c}</Pill>} />)}</Card>,
    <div className="fr-chat" key="1"><Say>Delivery to Chattogram?</Say><Say out>Yes. It takes two to three days, and you can pay on delivery.</Say><div className="fr-src"><Tick />Taken from your delivery policy</div><Say>Can you give me half price?</Say><div className="fr-src ask">Not in your policies. Passed to a person.</div></div>,
    <div className="fr-call" key="2"><small>Call, booking line</small><div className="fr-wave">{[30, 62, 44, 88, 56, 100, 70, 38, 82, 52, 94, 60, 34, 74, 46, 26].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * -0.17}s` }} />)}</div><Card><Row a="Fitting moved" b="Tuesday 3:00 to Thursday 4:00" end={<Pill t="y">To confirm</Pill>} /></Card></div>,
    <div className="fr-doc" key="3"><div className="fr-paper"><b>INVOICE</b><u /><u /><u /><mark>City Paper Ltd</mark><u /><mark>৳ 14,200</mark></div><Card><Field l="Supplier">City Paper Ltd</Field><Field l="Amount" on>৳ 14,200</Field><div className="fr-end"><Key>Looks right</Key></div></Card></div>,
    <div className="fr-line" key="4"><div><b>May do alone</b>{["Answer delivery times", "Send a reminder", "Sort new messages"].map((t) => <span key={t}><Tick />{t}</span>)}</div><div><b>Waits for you</b>{["Refunds", "Complaints", "A changed price"].map((t) => <span key={t}>{t}</span>)}</div></div>,
    <Card key="5"><Head a="What it did" b="Tuesday" /><ol className="fr-log"><li><b>Answered a question</b><span>2:14 am, delivery times</span></li><li><b>Asked a person</b><span>2:31 am, a refund</span></li><li className="on"><b>You corrected it</b><span>9:05 am, new rule saved</span></li></ol></Card>,
  ],
  rescue: [
    <Card key="0"><Head a="Review notes" /><Row a="Your records" b="Complete, some doubles" end={<Pill t="g">Keep</Pill>} /><Row a="Order screen" b="Too many steps" end={<Pill t="y">Redraw</Pill>} /><Row a="Stock report" b="Reads every order again" end={<Pill t="r">Repair</Pill>} /></Card>,
    <div className="fr-swap" key="1"><div className="fr-dos"><b>ORDER ENTRY v3.1</b>{["CUST CODE", "ITEM CODE", "WH CODE", "QTY/UOM"].map((t) => <span key={t}>{t}<u /></span>)}<em>F8=SAVE F3=EXIT</em></div><To /><Card><Head a="New order" /><Field l="Customer">Rahim Traders</Field><Field l="Item" on>Ceiling fan, 56 inch</Field><Key c="wide">Save order</Key></Card></div>,
    <Card key="2"><Head a="Where the wait is" /><div className="fr-wait">{([["Open the form", 16], ["Look for the customer", 88], ["Save", 22]] as [string, number][]).map(([n, w]) => <span key={n} className={w > 80 ? "hot" : ""}>{n}<i><u style={{ width: `${w}%` }} /></i></span>)}</div></Card>,
    <div className="fr-hub" key="3"><Card><Head a="Shop" /><Row a="Order 1186" b="Rahim Traders" /></Card><To /><Card><Head a="Stock" /><Row a="20 fans" b="Kept for 1186" /></Card><To /><Card><Head a="Accounts" /><Row a="Invoice 1186" b="Rahim Traders" /></Card></div>,
    <Card key="4"><Head a="Fault 14, invoice total" b="Fixed" /><div className="fr-check"><span><small>What should happen</small>The invoice matches the order</span><span><small>Before</small><s>Order ৳ 9,600, invoice ৳ 9,060</s></span><span className="on"><small>Now, on your screen</small>Order ৳ 9,600, invoice ৳ 9,600<Tick /></span></div></Card>,
    <Card key="5"><Head a="This month’s care" /><Row a="Backup opened and checked" b="The 3rd" end={<Tick />} /><Row a="Login fault repaired" b="The 11th" end={<Tick />} /><Row a="Delivery note, new field" b="Asked for by the warehouse" end={<Pill t="b">Next</Pill>} /></Card>,
  ],
};

/** The four rules on the About page, in the same order as the text there. */
export const ruleFragments: ReactNode[] = [
  <div className="fr-grid" key="0"><p><b /><b>A</b><b>B</b><b>C</b></p>{[["Rent, shop 2", "Paid", "3 Jan"], ["Rent, shop 5", "Paid", "4 Jan"], ["Rent, shop 7", "Due", "9 Jan"]].map((r, i) => <p key={r[0]}><b>{i + 1}</b>{r.map((c) => <span key={c}>{c}</span>)}</p>)}<em><Tick />Works fine. Keep it.</em></div>,
  <div className="fr-proto" key="1"><Card><Head a="Screen 1" /><i /><i /><Key c="wide">Next</Key></Card><To /><Card><Head a="Screen 2" /><Field l="Delivery day">Thursday</Field><Key c="wide">Confirm</Key></Card><Note a="Your comment" b="Can we ask for the phone number here?" at="" /></div>,
  <div className="fr-rel" key="2"><Card><Head a="Release 1" b={<Pill t="g">In use</Pill>} /><Track steps={["Order", "Pack", "Deliver"]} at={3} /></Card><Card><Head a="Release 2" b={<Pill t="b">Being built</Pill>} /><Track steps={["Invoice", "Payment", "Report"]} at={1} /></Card></div>,
  <Card key="3"><Head a="Refund for order 1186" b="Drafted" /><div className="fr-quote">Sorry about the broken lamp. We will send your money back today.</div><div className="fr-end"><Key>Approve</Key><Key c="pale">Change it</Key></div></Card>,
];
