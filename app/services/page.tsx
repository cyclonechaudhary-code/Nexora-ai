import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import { SERVICES } from "@/lib/config";

export const metadata: Metadata = { title: "Services", description: "AI customer support, lead generation, appointment, workflow, marketing and business intelligence automation." };

export default function Services() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="mb-3 text-5xl">Services</h1>
        <p className="max-w-[640px] text-lg text-brand-muted">Start with one system or combine several. Each is scoped, built and maintained by us.</p>
        <div className="grid-auto">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card card-a block">
              <h3 className="mb-2 text-lg">{s.title}</h3><p className="text-brand-muted">{s.desc}</p>
              <ul className="mt-2 list-disc pl-5 text-brand-muted">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
