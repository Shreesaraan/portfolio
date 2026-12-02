import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { SmartLink } from "./SmartLink";
import { SITE } from "@/config/site";
import { PipelineDiagram } from "../PipelineDiagram";

const PROJECTS = [
  {
    key: "crypto",
    kind: "Streaming",
    title: "Crypto Market Streaming Pipeline",
    summary: "A streaming pipeline that pulls crypto market data from the CoinGecko API, publishes it to Kafka, processes it with Spark and lands it in ADLS.",
    stack: ["CoinGecko", "Apache Kafka", "Apache Spark", "ADLS"],
  },
];

const Card = ({ p }) => (
  <Reveal>
    <motion.article
      data-testid={`project-card-${p.key}`}
      whileHover="hover"
      className="project-card group relative grid gap-8 overflow-hidden rounded-2xl border border-border p-6 md:grid-cols-12 md:p-10"
    >
      <span className="pointer-events-none absolute -right-4 -top-10 font-display text-[9rem] leading-none text-foreground/[0.04] md:text-[14rem]" aria-hidden="true">
        01
      </span>
      <div className="relative md:col-span-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag tag-accent">{p.kind}</span>
          <span className="tag">Portfolio project</span>
        </div>
        <h3 className="mt-6 font-display text-3xl leading-[1.05] md:text-4xl">{p.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{p.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => <li key={s} className="font-mono text-xs text-muted-foreground">#{s.replace(/\s+/g, "")}</li>)}
        </ul>
        <SmartLink href={SITE.repos[p.key]} label={`${p.title} repository`} testId={`project-repo-${p.key}`} className="btn-ghost mt-8">
          <Github size={16} /> View repository
        </SmartLink>
      </div>
      <div className="relative min-w-0 md:col-span-7">
        <PipelineDiagram />
      </div>
    </motion.article>
  </Reveal>
);

export const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="section">
    <SectionHead id="projects-title" index="05" kicker="Projects" title="A streaming pipeline," accent="end to end." />
    <div className="space-y-6">
      {PROJECTS.map((p) => <Card key={p.key} p={p} />)}
    </div>
  </section>
);
