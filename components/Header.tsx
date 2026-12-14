"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/config";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-navy/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-[1120px] items-center gap-3.5 px-5 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <i className="h-3.5 w-3.5 rounded bg-gradient-to-br from-brand-blue to-brand-violet" />NEXORA AI
        </Link>
        <button className="ml-auto rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 lg:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>Menu</button>
        <nav className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/10 bg-[#0b1130] px-5 pb-4 pt-2 lg:static lg:ml-auto lg:flex lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0`}>
          {NAV.map((n) => {
            const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className={`rounded-lg px-2.5 py-1.5 text-[.92rem] hover:bg-white/5 hover:text-white ${on ? "bg-white/5 text-white" : "text-brand-muted"}`}>{n.label}</Link>
            );
          })}
          <Link href="/book-call" onClick={() => setOpen(false)} className="btn !py-2 text-center">Book a Strategy Call</Link>
        </nav>
      </div>
    </header>
  );
}
