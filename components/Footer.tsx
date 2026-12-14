import Link from "next/link";
import { SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 text-sm text-brand-muted">
      <div className="mx-auto max-w-[1120px] px-5 py-8">
        <p><b className="text-white">{SITE.name}</b> {SITE.tagline}</p>
        <p className="mt-2">Serving businesses in the {SITE.markets}.</p>
        <p className="mt-2">
          <a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span className="mx-2">|</span>
          <Link className="hover:text-white" href="/privacy">Privacy Policy</Link>
        </p>
        <p className="mt-2">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
