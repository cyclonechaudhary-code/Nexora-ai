import Link from "next/link";

export default function CTA() {
  return (
    <section className="wrap">
      <div className="card p-10 text-center">
        <h2 className="mb-3 text-3xl">Find your first automation in a free audit</h2>
        <p className="text-brand-muted">We review your current process, show where automation helps, and give you an honest scope and price. No obligation.</p>
        <div className="my-6 flex flex-wrap justify-center gap-3">
          <Link className="btn" href="/free-audit">Book a Free Automation Audit</Link>
          <Link className="btn btn-s" href="/pricing">See pricing</Link>
        </div>
      </div>
    </section>
  );
}
