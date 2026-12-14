import type { Metadata } from "next";
import CTA from "@/components/CTA";
import WorkflowDemo from "@/components/WorkflowDemo";

export const metadata: Metadata = { title: "Solutions", description: "Interactive demos of lead generation, customer support and appointment booking automation workflows." };

export default function Solutions() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="mb-3 text-5xl">See the workflows</h1>
        <p className="max-w-[640px] text-lg text-brand-muted">Pick a workflow and run the demo to watch each step in order.</p>
        <WorkflowDemo />
      </section>
      <CTA />
    </>
  );
}
