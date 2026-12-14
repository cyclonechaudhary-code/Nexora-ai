import type { Metadata } from "next";
import CTA from "@/components/CTA";
import { CASES } from "@/lib/config";

export const metadata: Metadata = { title: "Case Studies", description: "Sample automation blueprints. Client results are published only with client approval." };

export default function CaseStudies() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="mb-3 text-5xl">Case studies</h1>
        <p className="max-w-[640px] text-lg text-brand-muted">Real client results appear here once clients approve publication. Until then, these are sample blueprints, not client outcomes.</p>
        <div className="grid-auto">
          {CASES.map((c) => (
            <div key={c.title} className="card card-a">
              <span className="rounded-full border border-amber-300/30 bg-amber-300/15 px-2.5 py-0.5 text-xs text-amber-300">Sample blueprint</span>
              <h3 className="mb-2 mt-3 text-lg">{c.title}</h3>
              <p className="text-brand-muted"><b>Problem:</b> {c.problem}</p>
              <p className="text-brand-muted"><b>Workflow:</b> {c.workflow}</p>
              <p className="text-brand-muted"><b>What we would measure:</b> {c.measure}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
