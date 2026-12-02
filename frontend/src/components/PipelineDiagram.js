import { useState } from "react";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import { PIPELINE } from "../content";
import { PipelineNode, Flow, KafkaLanes, StatusPill } from "./PipelineNode";

const FILTERS = ["all", "implemented", "planned"];

const Detail = ({ id }) => {
  const n = PIPELINE[id];
  return (
    <motion.div key={id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} data-testid="pipeline-detail-panel" aria-live="polite" className="grid gap-6 md:grid-cols-12">
      <div className="md:col-span-4">
        <p className="font-mono text-xs text-slate-400">Step {n.step}</p>
        <h4 data-testid="pipeline-detail-title" className="mt-2 font-display text-2xl font-bold text-white">{n.name}</h4>
        <p className="mt-1 text-sm text-slate-400">{n.kind}</p>
        <div className="mt-3"><StatusPill status={n.status} testId="pipeline-detail-status" /></div>
      </div>
      <div className="md:col-span-8">
        <p className="text-lg text-white">{n.summary}</p>
        <p className="mt-3 text-slate-300">{n.detail}</p>
      </div>
    </motion.div>
  );
};

export const PipelineDiagram = () => {
  const [sel, setSel] = useState("kafka");
  const [filter, setFilter] = useState("all");
  const p = (id, extra = {}) => ({ id, selected: sel === id, dimmed: filter !== "all" && PIPELINE[id].status !== filter, onSelect: setSel, ...extra });

  return (
    <div data-testid="pipeline-diagram" className="glass relative overflow-hidden rounded-[28px]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 px-5 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <span className="flex items-center gap-2"><span className="h-2.5 w-6 rounded-full bg-gradient-to-r from-blue-500 to-teal-300" /> Implemented</span>
          <span className="flex items-center gap-2"><span className="h-0 w-6 border-t-2 border-dashed border-amber-400" /> Planned</span>
        </div>
        <div className="flex rounded-full border border-white/10 p-1" role="group" aria-label="Filter components">
          {FILTERS.map((f) => (
            <button key={f} data-testid={`pipeline-filter-${f}`} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full px-3.5 py-1.5 text-xs capitalize transition-colors ${filter === f ? "bg-white text-[#070B14]" : "text-slate-300 hover:text-white"}`}>{f}</button>
          ))}
        </div>
      </div>
      <p className="flex items-center gap-2 px-5 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 xl:hidden">Swipe to follow the flow <MoveRight className="h-3.5 w-3.5" /></p>
      <div className="overflow-x-auto px-5 py-8 md:px-8 md:py-10" data-testid="pipeline-scroll">
        <div className="flex w-max items-center xl:mx-auto">
          <PipelineNode {...p("coingecko")} />
          <Flow />
          <PipelineNode {...p("python")} />
          <Flow />
          <PipelineNode {...p("kafka", { wide: true })}><KafkaLanes /></PipelineNode>
          <Flow />
          <div className="rounded-[22px] border border-blue-400/20 bg-blue-500/[0.04] p-3">
            <button type="button" data-testid="pipeline-node-adls" aria-pressed={sel === "adls"} onClick={() => setSel("adls")} className={`mb-3 flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/5 ${sel === "adls" ? "bg-white/[0.06] ring-1 ring-teal-300/60" : ""} ${filter === "planned" ? "opacity-25" : ""}`}>
              <span><span className="font-mono text-[10px] text-slate-400">04 </span><span className="font-display text-sm font-bold text-white">Azure Data Lake Storage Gen2</span><span className="ml-2 text-xs text-slate-400">· Delta Lake medallion</span></span>
              <StatusPill status="implemented" />
            </button>
            <div className="flex items-center">
              <PipelineNode {...p("bronze")} />
              <Flow />
              <PipelineNode {...p("silver")} />
              <Flow planned />
              <PipelineNode {...p("gold")} />
            </div>
          </div>
          <Flow planned />
          <PipelineNode {...p("dbsql")} />
        </div>
      </div>
      <div className="border-t border-white/5 bg-[#0A1020]/60 px-5 py-8 md:px-8"><Detail id={sel} /></div>
    </div>
  );
};
