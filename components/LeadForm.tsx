"use client";
import { FormEvent, useState } from "react";
import { BUDGETS, COUNTRIES, INDUSTRIES, SERVICES } from "@/lib/config";

type Source = "audit" | "strategy-call" | "contact";
const LABEL: Record<Source, string> = { audit: "Request free automation audit", "strategy-call": "Request strategy call", contact: "Send message" };

const Select = ({ name, label, options }: { name: string; label: string; options: string[] }) => (
  <label className="lbl">{label}
    <select name={name} className="inp">{options.map((o) => <option key={o}>{o}</option>)}</select>
  </label>
);

export default function LeadForm({ source }: { source: Source }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    let msg = "";
    if (!d.name?.trim()) msg = "Enter your full name.";
    else if (!/^\S+@\S+\.\S+$/.test(d.email || "")) msg = "Enter a valid work email, like name@company.com.";
    else if (!d.company?.trim()) msg = "Enter your company name.";
    else if (d.consent !== "on") msg = "Tick the consent box so we can contact you.";
    if (msg) { setError(msg); setState("error"); return; }

    setState("sending"); setError("");
    try {
      const r = await fetch("/api/lead", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, consent: true, source }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Something went wrong. Please try again.");
      form.reset(); setState("done");
    } catch (x) {
      setError(x instanceof Error ? x.message : "Something went wrong. Please try again."); setState("error");
    }
  }

  if (state === "done") {
    return <div className="card" role="status"><h3 className="mb-2 text-xl">Thank you, we have your request</h3><p className="text-brand-muted">We will be in touch by email shortly.</p></div>;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card grid gap-3.5 sm:grid-cols-2">
      <label className="lbl">Full name*<input name="name" autoComplete="name" className="inp" /></label>
      <label className="lbl">Work email*<input name="email" type="email" autoComplete="email" className="inp" /></label>
      <label className="lbl">Company*<input name="company" autoComplete="organization" className="inp" /></label>
      <Select name="country" label="Country" options={COUNTRIES} />
      <Select name="industry" label="Industry" options={INDUSTRIES.map((x) => x.name)} />
      {source === "strategy-call" ? (
        <>
          <label className="lbl">Preferred date<input name="preferred_date" type="date" className="inp" /></label>
          <Select name="preferred_time" label="Preferred time (your local time)" options={["Morning", "Afternoon", "Evening"]} />
          <Select name="budget" label="Monthly budget range" options={BUDGETS} />
        </>
      ) : (
        <Select name="interest" label="Interested in" options={SERVICES.map((x) => x.title)} />
      )}
      <label className="lbl sm:col-span-2">What would you like to automate?<textarea name="message" rows={3} maxLength={4000} className="inp" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="flex items-start gap-2 text-sm text-brand-muted sm:col-span-2">
        <input type="checkbox" name="consent" className="mt-1" />
        <span>I agree to be contacted about this request and have read the <a href="/privacy" className="underline">Privacy Policy</a>.</span>
      </label>
      {state === "error" && <p className="text-red-300 sm:col-span-2" role="alert">{error}</p>}
      <button className="btn sm:col-span-2 disabled:opacity-60" disabled={state === "sending"}>{state === "sending" ? "Sending..." : LABEL[source]}</button>
    </form>
  );
}
