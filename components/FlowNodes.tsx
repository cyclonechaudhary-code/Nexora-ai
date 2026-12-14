import type { CSSProperties } from "react";

export default function FlowNodes({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((s, i) => (
        <span key={s} className="contents">
          {i > 0 && <span className="text-brand-muted">›</span>}
          <span className="node" style={{ "--d": i } as CSSProperties}>{s}</span>
        </span>
      ))}
    </div>
  );
}
