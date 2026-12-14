import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { SITE } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SOURCES = ["audit", "strategy-call", "contact"];
const hits = new Map<string, { n: number; t: number }>();

// Best-effort rate limit (per server instance): 8 submissions per 10 minutes per IP.
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 600_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n++;
  return h.n > 8;
}
const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("Too many requests. Please try again in a few minutes.", 429);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return fail("Invalid request."); }

  if (s(b.website, 200)) return NextResponse.json({ ok: true }); // honeypot: bots fill this in

  const source = s(b.source, 30);
  const name = s(b.name, 120), email = s(b.email, 254), company = s(b.company, 160);
  if (!SOURCES.includes(source)) return fail("Invalid request.");
  if (!name) return fail("Enter your full name.");
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail("Enter a valid work email, like name@company.com.");
  if (!company) return fail("Enter your company name.");
  if (b.consent !== true) return fail("Tick the consent box so we can contact you.");

  const date = s(b.preferred_date, 10);
  const lead = {
    source, name, email, company,
    country: s(b.country, 80) || null,
    industry: s(b.industry, 80) || null,
    interest: s(b.interest, 120) || null,
    message: s(b.message, 4000) || null,
    preferred_date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
    preferred_time: s(b.preferred_time, 40) || null,
    budget: s(b.budget, 60) || null,
    consent: true,
  };

  const saveToSupabase = async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) throw new Error("Supabase is not configured");
    const sb = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await sb.from("leads").insert(lead);
    if (error) throw new Error(`Supabase: ${error.message}`);
  };

  const sendWebhook = async () => {
    const url = process.env.WEBHOOK_URL || process.env.NEXT_PUBLIC_WEBHOOK_URL;
    if (!url) throw new Error("Webhook is not configured");
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "lead.created", site: "nexora-ai", created_at: new Date().toISOString(), lead }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
  };

  // Run both. The visitor sees success if the lead reached at least one destination.
  const [db, hook] = await Promise.allSettled([saveToSupabase(), sendWebhook()]);
  if (db.status === "rejected") console.error("[lead] database:", db.reason?.message);
  if (hook.status === "rejected") console.error("[lead] webhook:", hook.reason?.message);

  if (db.status === "rejected" && hook.status === "rejected") {
    return fail(`We could not save your request. Please email ${SITE.email} instead.`, 502);
  }
  return NextResponse.json({ ok: true });
}
