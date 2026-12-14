import type { Metadata } from "next";
import CTA from "@/components/CTA";

export const metadata: Metadata = { title: "About", description: "How NEXORA AI approaches AI automation: scope first, humans in the loop, secure by default." };
const P = [
  ["Scope before price", "We map the process first, then quote what it takes."],
  ["Humans in the loop", "AI handles routine work and escalates the rest."],
  ["Security by default", "Credentials stay on the server. We collect only the data a workflow needs."],
  ["Measure what matters", "Monthly reports tie each workflow to a business metric you choose."],
];

export default function About() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="mb-3 text-5xl">About NEXORA AI</h1>
        <p className="max-w-[640px] text-lg text-brand-muted">We help growing businesses replace repetitive work with reliable AI-assisted systems, and we keep them running after launch.</p>
        <div className="grid-auto">{P.map(([t, d]) => (<div key={t} className="card card-a"><h3 className="mb-2 text-lg">{t}</h3><p className="text-brand-muted">{d}</p></div>))}</div>
      </section>
      <CTA />
    </>
  );
}
