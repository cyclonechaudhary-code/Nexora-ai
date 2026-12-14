import type { Metadata } from "next";
import SmartLink from "@/components/SmartLink";
import { PLANS, PRICING_NOTE } from "@/lib/config";

export const metadata: Metadata = { title: "Pricing", description: "Starting prices for NEXORA AI automation packages: Starter, Growth, Pro and Enterprise." };
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function Pricing() {
  return (
    <section className="wrap hero">
      <h1 className="mb-3 text-5xl">Pricing</h1>
      <p className="max-w-[640px] text-lg text-brand-muted">{PRICING_NOTE}</p>
      <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))" }}>
        {PLANS.map((p) => (
          <div key={p.name} className={`card flex flex-col ${p.highlight ? "card-a" : ""}`}>
            <h3 className="mb-2 text-lg">{p.name}</h3>
            {p.price == null ? (
              <><div className="font-display text-3xl font-bold">Custom</div><p className="text-brand-muted">Scoped per project</p></>
            ) : (
              <><div className="font-display text-3xl font-bold">{usd(p.price)}<span className="text-base font-normal text-brand-muted"> /month from</span></div>
                {p.setupFee != null && <p className="text-brand-muted">One-time setup from {usd(p.setupFee)}</p>}</>
            )}
            <ul className="my-3 list-disc pl-5 text-brand-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <div className="mt-auto grid gap-2">
              <SmartLink href={p.ctaUrl} className={`btn text-center ${p.highlight ? "" : "btn-s"}`}>{p.ctaLabel}</SmartLink>
              {p.setupUrl && <SmartLink href={p.setupUrl} className="text-center text-sm text-brand-muted underline">Pay setup fee</SmartLink>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
