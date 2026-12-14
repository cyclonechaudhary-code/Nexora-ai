import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = { title: "Book a Strategy Call", description: "Book a strategy call with NEXORA AI." };

export default function BookCall() {
  return (
    <section className="wrap hero">
      <h1 className="mb-3 text-5xl">Book a strategy call</h1>
      <p className="mb-6 max-w-[640px] text-lg text-brand-muted">Answer a few questions so the call is useful from the first minute.</p>
      <div className="max-w-[720px]"><LeadForm source="strategy-call" /></div>
    </section>
  );
}
