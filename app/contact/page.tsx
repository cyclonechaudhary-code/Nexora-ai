import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Contact", description: "Tell NEXORA AI what you want to automate." };

export default function Contact() {
  return (
    <section className="wrap hero">
      <h1 className="mb-3 text-5xl">Contact</h1>
      <p className="mb-6 max-w-[640px] text-lg text-brand-muted">Tell us what you want to automate. Prefer email? Write to <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <div className="max-w-[720px]"><LeadForm source="contact" /></div>
    </section>
  );
}
