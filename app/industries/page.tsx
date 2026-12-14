import type { Metadata } from "next";
import CTA from "@/components/CTA";
import { INDUSTRIES } from "@/lib/config";

export const metadata: Metadata = { title: "Industries", description: "AI automation for real estate, agencies, e-commerce, healthcare administration, consulting and SMEs." };

export default function Industries() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="mb-3 text-5xl">Industries</h1>
        <p className="max-w-[640px] text-lg text-brand-muted">The same building blocks, shaped around how your sector actually works.</p>
        <div className="grid-auto">{INDUSTRIES.map((x) => (<div key={x.name} className="card card-a"><h3 className="mb-2 text-lg">{x.name}</h3><p className="text-brand-muted">{x.text}</p></div>))}</div>
      </section>
      <CTA />
    </>
  );
}
