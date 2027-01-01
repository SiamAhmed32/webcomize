"use client";

import { useActionState } from "react";
import { statuses, type Status } from "@/lib/enquiry";
import { removeEnquiry, saveEnquiry, type SaveState } from "./actions";

const start: SaveState = { message: "", note: "" };

export function Manage({ id, status }: { id: number; status: Status }) {
  const [state, action, busy] = useActionState(saveEnquiry, start);
  const current = state.ok ? status : state.status ?? status;
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <fieldset>
        <legend>Status</legend>
        <div className="chips">
          {statuses.map((name) => <label key={name}><input type="radio" name="status" value={name} defaultChecked={name === current} /><span>{name}</span></label>)}
        </div>
      </fieldset>
      <label htmlFor="note">Add a private note<textarea id="note" name="note" rows={4} defaultValue={state.note} /></label>
      <button className="btn sm" type="submit" disabled={busy}>{busy ? "Saving" : "Save"}</button>
      <p className={state.ok ? "adm-good" : "adm-bad"} role="status">{busy ? "" : state.message}</p>
    </form>
  );
}

/** For people who ask for their details to be deleted, as the privacy page promises. */
export function Remove({ id }: { id: number }) {
  const [state, action, busy] = useActionState(removeEnquiry, { message: "" });
  return (
    <details>
      <summary>Delete this enquiry</summary>
      <form action={action}>
        <input type="hidden" name="id" value={id} />
        <label className="adm-sure"><input type="checkbox" name="sure" value="yes" required /> Delete it and its notes for good. This cannot be undone.</label>
        <button className="adm-button adm-bad" type="submit" disabled={busy}>{busy ? "Deleting" : "Delete for good"}</button>
        <p className="adm-bad" role="status">{busy ? "" : state.message}</p>
      </form>
    </details>
  );
}
