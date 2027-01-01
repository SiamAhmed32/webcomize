"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore, useTransition, type FormEvent } from "react";
import { sendEnquiry } from "@/app/contact/actions";
import {
  dayLabel, dhakaDate, emptyEnquiry, offeredDays, pains, readEnquiry, slotLabel, slots, slotStart, TRAP, type EnquiryErrors, type EnquiryState,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { Arrow, Ext } from "./ui";

/** Today in Dhaka. Checked every minute, so a page left open overnight offers the right days. */
const everyMinute = (update: () => void) => { const id = setInterval(update, 60_000); return () => clearInterval(id); };
const useDhakaToday = () => useSyncExternalStore(everyMinute, () => dhakaDate(Date.now()), () => "");

/** What to focus for each field, in page order. */
const targets: [keyof EnquiryErrors, id: string][] = [["pains", "pain0"], ["name", "fname"], ["email", "femail"], ["message", "fmsg"], ["day", "day0"], ["time", "time0"]];

const visitorTime = (day: string, time: string) => {
  const start = slotStart(day, time);
  if (start.getTimezoneOffset() === -360) return "";
  return start.toLocaleString("en-GB", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true });
};

export function MeetingForm() {
  // This pair is the version without JavaScript: the browser posts the form and the page comes back with the answer.
  const [posted, post, posting] = useActionState(sendEnquiry, emptyEnquiry, "/contact#contact");
  // With JavaScript we send it ourselves, so a lost connection cannot take the visitor's text with it.
  const [answer, setAnswer] = useState<EnquiryState | null>(null);
  const [sending, start] = useTransition();
  const state = answer ?? posted, busy = sending || posting;
  const { values, errors = {} } = state;

  const today = useDhakaToday();
  const days = state.days ?? (today ? offeredDays(today) : []);
  const [picked, setDay] = useState(values.day), [time, setTime] = useState(values.time);
  const day = days.includes(picked) ? picked : "";
  const local = day && time ? visitorTime(day, time) : "";

  const opened = useRef(0), problem = useRef<HTMLParagraphElement>(null), done = useRef<HTMLDivElement>(null);
  useEffect(() => { opened.current = Date.now(); }, []);
  useEffect(() => {
    if (state.status === "sent") done.current?.focus();
    if (state.status !== "error") return;
    const wrong = targets.find(([field]) => state.errors?.[field]);
    (wrong ? document.getElementById(wrong[1]) : problem.current)?.focus();
  }, [state]);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    if (opened.current) form.set("started", String(opened.current));
    start(async () => {
      try {
        setAnswer(await sendEnquiry(emptyEnquiry, form));
      } catch {
        setAnswer({
          status: "error", values: readEnquiry(form),
          message: `We could not reach our server, so we cannot say this was sent. Your text is still here. Please try again, or email it to ${site.email}.`,
        });
      }
    });
  };

  if (state.status === "sent") {
    const slot = slotLabel(values.day, values.time);
    const summary = [
      `Name: ${values.name}`, `Email: ${values.email}`, values.pains.length && `It is mostly: ${values.pains.join(", ")}`,
      values.message && `A bad day: ${values.message}`, slot && `Good time: ${slot}`,
    ].filter(Boolean).join("\n");
    return (
      <div className="done" id="done" ref={done} tabIndex={-1} role="group" aria-labelledby="done-h">
        <h3 id="done-h">We have your request.</h3>
        <p>
          It is saved in our inbox and we will reply to {values.email}.{" "}
          {state.emailed ? "We have also emailed you a confirmation." : "You will not get an automatic confirmation email, so keep this page if you want a copy."}
        </p>
        {slot && <p>The time you picked is a request. It is not booked until we confirm it with you. To book one yourself, use our calendar.</p>}
        <pre id="brief">{summary}</pre>
        <div className="acts">
          <Ext className="btn line" href={site.calendar}>Open calendar</Ext>
          <button type="button" className="link" onClick={() => { setDay(""); setTime(""); opened.current = Date.now(); setAnswer(emptyEnquiry); }}>Write another</button>
        </div>
      </div>
    );
  }

  const error = (field: keyof EnquiryErrors) => errors[field] && <p className="err" id={`err-${field}`}>{errors[field]}</p>;
  const wrong = (field: keyof EnquiryErrors) => ({ "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? `err-${field}` : undefined });

  return (
    <form id="form" action={post} onSubmit={send} noValidate aria-busy={busy}>
      <fieldset aria-describedby={errors.pains && "err-pains"}>
        <legend>It is mostly</legend>
        <div className="chips">
          {pains.map((pain, i) => (
            <label key={pain}><input type="checkbox" name="pain" id={`pain${i}`} value={pain} defaultChecked={values.pains.includes(pain)} /><span>{pain}</span></label>
          ))}
        </div>
        {error("pains")}
      </fieldset>
      <div className="pair">
        <div>
          <label htmlFor="fname">Your name<input id="fname" name="name" autoComplete="name" required defaultValue={values.name} {...wrong("name")} /></label>
          {error("name")}
        </div>
        <div>
          <label htmlFor="femail">Email<input id="femail" name="email" type="email" autoComplete="email" required defaultValue={values.email} {...wrong("email")} /></label>
          {error("email")}
        </div>
      </div>
      <label htmlFor="fmsg">
        What happens on a bad day?
        <textarea id="fmsg" name="message" rows={3} placeholder="Orders come in on WhatsApp and we lose track of who paid." defaultValue={values.message} {...wrong("message")} />
      </label>
      {error("message")}
      <fieldset aria-describedby={["zone", errors.day && "err-day", errors.time && "err-time"].filter(Boolean).join(" ")}>
        <legend>A good time to talk</legend>
        <noscript><style>{"#days{display:none}"}</style></noscript>
        <div className="chips days" id="days">
          {/* The page is built ahead of time, so real days are filled in by the browser. Blank chips hold their place. */}
          {!today && [0, 1, 2, 3, 4].map((i) => <span key={i} aria-hidden="true" style={{ visibility: "hidden" }}>Sun, 4 Jan</span>)}
          {days.map((value, i) => (
            <label key={value}><input type="radio" name="day" id={`day${i}`} value={value} checked={day === value} onChange={() => setDay(value)} /><span>{dayLabel(value)}</span></label>
          ))}
        </div>
        <div className="chips" id="times">
          {slots.map(([value, label], i) => (
            <label key={value}><input type="radio" name="time" id={`time${i}`} value={value} checked={time === value} onChange={() => setTime(value)} /><span>{label}</span></label>
          ))}
        </div>
        {error("day")}
        {error("time")}
        <p className="hint" id="zone">
          Times are in Dhaka (GMT+6). {local && `For you that is ${local}. `}This asks for a time. It is not booked until we confirm it.
        </p>
        {(day || time) && <button type="button" className="link" onClick={() => { setDay(""); setTime(""); }}>Clear the time</button>}
      </fieldset>
      <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
        <label htmlFor="fextra">Leave this empty<input id="fextra" name={TRAP} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="err" id="err" role="alert" tabIndex={-1} ref={problem}>{state.message}</p>
      <button className="btn wide" type="submit" aria-disabled={busy}>{busy ? "Sending your request" : "Send my request"}<Arrow /></button>
    </form>
  );
}
