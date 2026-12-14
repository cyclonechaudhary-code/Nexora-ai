"use client";
import { useEffect, useRef, useState } from "react";
import { WORKFLOWS } from "@/lib/config";

export default function WorkflowDemo() {
  const [i, setI] = useState(0);
  const [lit, setLit] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stop = () => { if (timer.current) clearInterval(timer.current); };
  useEffect(() => stop, []);
  const w = WORKFLOWS[i];

  const pick = (n: number) => { stop(); setI(n); setLit(0); };
  const run = () => {
    stop(); setLit(0);
    let k = 0;
    timer.current = setInterval(() => {
      k++; setLit(k);
      if (k >= w.steps.length) stop();
    }, 650);
  };

  return (
    <>
      <div className="my-4 flex flex-wrap gap-2" role="tablist">
        {WORKFLOWS.map((x, n) => (
          <button key={x.name} role="tab" aria-selected={n === i} onClick={() => pick(n)}
            className={`rounded-full border px-4 py-1.5 ${n === i ? "border-brand-blue bg-brand-blue/20 text-white" : "border-white/10 bg-white/5 text-brand-muted"}`}>{x.name}</button>
        ))}
      </div>
      <div className="card">
        <div className="flex flex-wrap items-center gap-2">
          {w.steps.map((s, n) => (
            <span key={s} className="contents">
              {n > 0 && <span className="text-brand-muted">›</span>}
              <span className={`node ${n < lit ? "on" : ""}`}>{s}</span>
            </span>
          ))}
        </div>
        <div className="my-5"><button className="btn" onClick={run}>Run demo</button></div>
        <h3 className="mb-2 text-lg">Business value</h3>
        <p className="text-brand-muted">{w.value}</p>
      </div>
    </>
  );
}
