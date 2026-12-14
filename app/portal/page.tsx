"use client";
import { FormEvent, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getBrowserSupabase } from "@/lib/supabase";
import { PORTAL, SITE } from "@/lib/config";

export default function Portal() {
  const sb = getBrowserSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    sb.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = sb.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, [sb]);

  async function signIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!sb) return;
    const f = new FormData(e.currentTarget);
    setBusy(true); setMsg("");
    const { error } = await sb.auth.signInWithPassword({ email: String(f.get("email")).trim(), password: String(f.get("password")) });
    setBusy(false);
    if (error) setMsg("Sign-in failed. Check your email and password and try again.");
  }

  async function forgot(form: HTMLFormElement | null) {
    if (!sb || !form) return;
    const email = String(new FormData(form).get("email") || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setMsg("Enter your email above, then select Forgot password."); return; }
    await sb.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/portal` });
    setMsg("If that email has an account, a reset link is on its way.");
  }

  async function setPassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!sb) return;
    const pw = String(new FormData(e.currentTarget).get("password"));
    if (pw.length < 8) { setMsg("Use at least 8 characters."); return; }
    const { error } = await sb.auth.updateUser({ password: pw });
    if (error) setMsg("Could not update the password. Request a new reset link."); else { setRecovery(false); setMsg(""); }
  }

  if (!ready) return <section className="wrap hero"><p className="text-brand-muted">Loading...</p></section>;

  if (!sb) return (
    <section className="wrap hero"><h1 className="mb-3 text-5xl">Client portal</h1>
      <p className="text-brand-muted">The portal is not available right now. Please email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></section>
  );

  if (session && recovery) return (
    <section className="wrap hero"><h1 className="mb-3 text-4xl">Set a new password</h1>
      <form onSubmit={setPassword} className="card grid max-w-md gap-3.5">
        <label className="lbl">New password<input name="password" type="password" autoComplete="new-password" minLength={8} className="inp" /></label>
        {msg && <p className="text-red-300" role="alert">{msg}</p>}
        <button className="btn">Save password</button>
      </form></section>
  );

  if (session) return (
    <section className="wrap hero">
      <h1 className="mb-1 text-4xl">Client portal</h1>
      <p className="text-brand-muted">Signed in as {session.user.email}</p>
      <div className="grid-auto">
        <div className="card"><h3 className="mb-2 text-lg">Project status</h3><p className="text-brand-muted">{PORTAL.statusText}</p></div>
        <div className="card"><h3 className="mb-2 text-lg">Support</h3><p className="text-brand-muted">Questions or changes to a workflow? Email us and include your company name.</p>
          <a className="btn btn-s mt-3" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Support request")}`}>Email support</a></div>
        {PORTAL.billingUrl && <div className="card"><h3 className="mb-2 text-lg">Invoices and payments</h3><p className="text-brand-muted">View invoices and manage your payment method.</p>
          <a className="btn btn-s mt-3" href={PORTAL.billingUrl} target="_blank" rel="noopener noreferrer">Open billing</a></div>}
      </div>
      <button className="btn btn-s mt-8" onClick={() => sb.auth.signOut()}>Sign out</button>
    </section>
  );

  return (
    <section className="wrap hero">
      <h1 className="mb-3 text-5xl">Client portal</h1>
      <p className="mb-6 max-w-[640px] text-lg text-brand-muted">Sign in with the email and password we set up for you. Need access? Email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <form onSubmit={signIn} className="card grid max-w-md gap-3.5" id="login">
        <label className="lbl">Email<input name="email" type="email" autoComplete="email" required className="inp" /></label>
        <label className="lbl">Password<input name="password" type="password" autoComplete="current-password" required className="inp" /></label>
        {msg && <p className="text-red-300" role="alert">{msg}</p>}
        <button className="btn disabled:opacity-60" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
        <button type="button" className="text-sm text-brand-muted underline" onClick={() => forgot(document.getElementById("login") as HTMLFormElement)}>Forgot password</button>
      </form>
    </section>
  );
}
