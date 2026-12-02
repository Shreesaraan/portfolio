import { Reveal, SectionHead } from "./Reveal";

const GROUPS = [
  { title: "Languages & Query", items: ["Python", "SQL", "HiveQL"] },
  { title: "Distributed Processing", items: ["Apache Spark", "PySpark", "Hadoop"] },
  { title: "Cloud & Lakehouse", items: ["Databricks", "Azure Data Factory", "ADLS Gen2"] },
  { title: "Streaming & Ingestion", items: ["Apache Kafka", "REST API ingestion", "Event-triggered loads"] },
  { title: "Patterns & Operations", items: ["Medallion architecture", "Upserts", "Audit tables", "RunOps automation"] },
];

export const Skills = () => (
  <section id="skills" data-testid="skills-section" className="section">
    <div className="container-x">
      <SectionHead index="02" kicker="Skills" title="The toolkit." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05} className={`${i === 0 || i === 1 ? "lg:col-span-3" : "lg:col-span-2"} h-full`}>
            <article data-testid={`skills-category-${i + 1}`} className="bento h-full rounded-3xl border border-border bg-card p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[hsl(var(--primary)/0.5)]">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-bold">{group.title}</h3>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => <li key={skill} className="rounded-full border border-border bg-background/40 px-3.5 py-1.5 text-sm">{skill}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
