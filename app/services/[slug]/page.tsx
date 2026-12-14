import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/config";

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = SERVICES.find((x) => x.slug === params.slug);
  return { title: s?.title, description: s?.desc };
}

export default function Service({ params }: { params: { slug: string } }) {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) notFound();
  return (
    <section className="wrap hero">
      <Link href="/services" className="text-brand-muted hover:text-white">Back to services</Link>
      <h1 className="mb-3 mt-3 text-5xl">{s.title}</h1>
      <p className="max-w-[640px] text-lg text-brand-muted">{s.desc}</p>
      <div className="card card-a mt-6 max-w-xl">
        <h3 className="mb-2 text-lg">What is included</h3>
        <ul className="list-disc pl-5 text-brand-muted">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
      <div className="my-6 flex flex-wrap gap-3">
        <Link className="btn" href="/free-audit">Book a Free Automation Audit</Link>
        <Link className="btn btn-s" href="/solutions">See workflow demos</Link>
      </div>
    </section>
  );
}
