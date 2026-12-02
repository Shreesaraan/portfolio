import { Globe, Code2, Layers, Database, Sparkles, Gem, BarChart3, HardDrive } from "lucide-react";
import { PIPELINE } from "../content";

const ICONS = { coingecko: Globe, python: Code2, kafka: Layers, adls: HardDrive, bronze: Database, silver: Sparkles, gold: Gem, dbsql: BarChart3 };

export const StatusPill = ({ status, testId }) => (
  <span data-testid={testId} className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${status === "planned" ? "bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/30" : "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/30"}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${status === "planned" ? "border border-amber-300" : "bg-emerald-300"}`} />
    {status}
  </span>
);

export const Flow = ({ planned }) => (
  <div className="relative mx-1 h-6 w-8 shrink-0 self-center" aria-hidden="true">
    <div className={`absolute left-0 right-1 top-1/2 ${planned ? "border-t border-dashed border-amber-400/60" : "h-px bg-gradient-to-r from-blue-500/70 to-teal-300/70"}`} />
    {!planned && <span className="flow-dot" />}
    <svg viewBox="0 0 8 8" className={`absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 ${planned ? "text-amber-400/70" : "text-teal-300"}`}><path d="M0 0L8 4L0 8z" fill="currentColor" /></svg>
  </div>
);

export const PipelineNode = ({ id, selected, dimmed, onSelect, wide, children }) => {
  const n = PIPELINE[id];
  const Icon = ICONS[id];
  const planned = n.status === "planned";
  return (
    <button
      type="button"
      data-testid={`pipeline-node-${id}`}
      aria-pressed={selected}
      onClick={() => onSelect(id)}
      className={`node group relative flex shrink-0 flex-col items-start rounded-2xl border p-3.5 text-left transition-[opacity,transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${wide ? "w-[168px]" : "w-[122px]"} ${planned ? "node-planned border-dashed border-amber-400/50" : "border-white/10 bg-[#0F1729]"} ${selected ? "node-selected" : ""} ${dimmed ? "opacity-25" : "opacity-100"}`}
    >
      <span className="font-mono text-[10px] text-slate-400">{n.step}</span>
      <Icon className={`mt-2 h-5 w-5 ${planned ? "text-amber-300" : "text-teal-300"}`} strokeWidth={1.6} />
      <span className="mt-3 font-display text-[15px] font-bold leading-tight text-white">{n.name}</span>
      <span className="mt-1 text-[12px] leading-snug text-slate-400">{n.kind}</span>
      {children}
      <span className="mt-3"><StatusPill status={n.status} /></span>
    </button>
  );
};

export const KafkaLanes = () => (
  <div className="mt-3 grid w-full gap-1.5" aria-label="Three Kafka partitions">
    {[0, 1, 2].map((p) => (
      <div key={p} data-testid={`kafka-partition-${p}`} className="relative flex h-6 items-center overflow-hidden rounded-md border border-blue-400/20 bg-blue-500/[0.06] px-2">
        <span className="relative z-10 font-mono text-[10px] text-blue-200">P{p}</span>
        <span className="lane-pulse" style={{ animationDelay: `${p * 0.6}s` }} />
      </div>
    ))}
  </div>
);
