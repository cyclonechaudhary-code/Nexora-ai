import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = { title: "Free Automation Audit", description: "Request a free audit of where AI automation can save your team time." };

export default function FreeAudit() {
  return (
    <section className="wrap hero">
      <h1 className="mb-3 text-5xl">Free automation audit</h1>
      <p className="mb-6 max-w-[640px] text-lg text-brand-muted">Tell us about your business. We review your current process and show where automation helps, with an honest scope and price.</p>
      <div className="max-w-[720px]"><LeadForm source="audit" /></div>
    </section>
  );
}
