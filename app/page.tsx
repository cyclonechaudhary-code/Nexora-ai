import Link from "next/link";
import CTA from "@/components/CTA";
import FlowNodes from "@/components/FlowNodes";
import { FUNNEL, SERVICES } from "@/lib/config";

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <h1 className="mb-3 text-[clamp(2.2rem,6vw,4rem)]">Your Business Deserves Smarter Automation.</h1>
        <p className="max-w-[640px] text-lg text-brand-muted">We design and implement intelligent AI systems that automate repetitive operations, accelerate customer acquisition and help growing businesses scale efficiently.</p>
        <div className="my-6 flex flex-wrap gap-3">
          <Link className="btn" href="/free-audit">Book a Free Automation Audit</Link>
          <Link className="btn btn-s" href="/solutions">Explore Our Solutions</Link>
        </div>
        <div className="card hf mt-8">
          <FlowNodes steps={["Customer", "AI Agent", "Automation Workflow", "CRM", "Business Growth"]} />
          <p className="mt-3.5 text-brand-muted">Illustrative flow: a customer message is handled by an AI agent, triggers a workflow and lands in your CRM.</p>
        </div>
      </section>

      <section className="wrap">
        <h2 className="text-4xl">Six systems, built around your operations</h2>
        <div className="grid-auto">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card card-a block">
              <h3 className="mb-2 text-lg">{s.title}</h3><p className="text-brand-muted">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap">
        <h2 className="text-4xl">How we work with you</h2>
        <p className="text-brand-muted">One path from first visit to a running system.</p>
        <div className="mt-6 grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))" }}>
          {FUNNEL.map((x, i) => (<div key={x} className="card"><b>{i + 1}</b><p className="text-brand-muted">{x}</p></div>))}
        </div>
      </section>

      <section className="wrap">
        <h2 className="text-4xl">Honest by design</h2>
        <div className="grid-auto">
          <div className="card"><h3 className="mb-2 text-lg">No invented proof</h3><p className="text-brand-muted">You will not find made-up logos, testimonials or statistics here. Results are published only when a client approves them.</p></div>
          <div className="card"><h3 className="mb-2 text-lg">Scope before price</h3><p className="text-brand-muted">Usage, integrations and third-party costs are validated in the audit before any proposal.</p></div>
          <div className="card"><h3 className="mb-2 text-lg">People stay in control</h3><p className="text-brand-muted">Every AI workflow has a clear route to a human.</p></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
