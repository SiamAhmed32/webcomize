import { notFound, redirect } from "next/navigation";
import { isOwner, ownerConfig } from "@/server/session";
import { signIn } from "../actions";
import type { Query } from "../read";

const problems: Record<string, string> = {
  wrong: "That password is not right.",
  wait: "Too many tries. Please wait 10 minutes and try again.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<Query> }) {
  if (!ownerConfig()) notFound();
  if (await isOwner()) redirect("/admin");
  const { error } = await searchParams;
  const problem = typeof error === "string" ? problems[error] : undefined;
  return (
    <form className="adm-login" action={signIn}>
      <h1>Enquiry inbox</h1>
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus aria-describedby={problem && "adm-problem"} />
      {problem && <p className="adm-bad" id="adm-problem" role="alert">{problem}</p>}
      <button className="btn" type="submit">Sign in</button>
    </form>
  );
}
