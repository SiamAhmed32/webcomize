"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cleanText, isStatus, limits, type Status } from "@/lib/enquiry";
import { deleteEnquiry, updateEnquiry } from "@/server/enquiries";
import { allow, clientIp, forget } from "@/server/limit";
import { endSession, isOwner, ownerConfig, passwordMatches, startSession } from "@/server/session";
import { readId } from "./read";

export async function signIn(form: FormData) {
  const config = ownerConfig();
  if (!config) notFound();
  const ip = clientIp(await headers());
  // Counted before the password is checked, so guessing in parallel gains nothing.
  if (!(await allow("login", ip))) redirect("/admin/login?error=wait");
  if (!(await passwordMatches(String(form.get("password") ?? ""), config.hash))) redirect("/admin/login?error=wrong");
  await forget("login", ip);
  await startSession(config);
  redirect("/admin");
}

export async function signOut() {
  if (!ownerConfig()) notFound();
  await endSession();
  redirect("/admin/login");
}

export type RemoveState = { message: string };

export async function removeEnquiry(_: RemoveState, form: FormData): Promise<RemoveState> {
  const id = readId(form.get("id"));
  if (!(await isOwner())) return { message: "Not deleted. Please sign in again." };
  if (!id || form.get("sure") !== "yes") return { message: "Not deleted. Tick the box first." };
  try {
    await deleteEnquiry(id);
  } catch {
    console.error(`Enquiry ${id}: delete failed.`);
    return { message: "Not deleted. The database did not answer. Please try again." };
  }
  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export type SaveState = { ok?: boolean; message: string; status?: Status; note: string };

export async function saveEnquiry(_: SaveState, form: FormData): Promise<SaveState> {
  const id = readId(form.get("id")), status = form.get("status"), note = cleanText(String(form.get("note") ?? ""));
  const failed = (message: string): SaveState => ({ ok: false, message, note, status: isStatus(status) ? status : undefined });
  // An answer, not a redirect, so a note is not lost when the session runs out.
  if (!(await isOwner())) return failed("Not saved. You have been signed out. Copy your note, then sign in again.");
  if (!id || !isStatus(status)) return failed("Not saved. Please choose a status.");
  if (note.length > limits.note) return failed(`Not saved. Keep the note under ${limits.note} characters.`);
  try {
    if (!(await updateEnquiry(id, { status, note }))) return failed("Not saved. This enquiry no longer exists.");
  } catch {
    console.error(`Enquiry ${id}: update failed.`);
    return failed("Not saved. The database did not answer. Please try again.");
  }
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Saved.", note: "", status };
}
