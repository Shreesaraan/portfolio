import { Reveal, SectionHead } from "./Reveal";

const GROUPS = [
  { title: "Programming & Query Languages", items: ["Python", "SQL", "PySpark"] },
  { title: "Big Data & Distributed Processing", items: ["Apache Spark", "PySpark", "Hadoop", "Spark SQL", "Delta Lake"] },
  { title: "Cloud & Data Platforms", items: ["Microsoft Azure", "Azure Data Factory", "Azure Data Lake Storage Gen2", "Azure Databricks", "Unity Catalog"] },
  // { title: "Data Ingestion & Streaming", items: ["Apache Kafka", "REST API Integration", "Batch Processing", "Stream Processing", "Event-driven Ingestion"] },
  { title: "Data Engineering Concepts", items: ["Medallion Architecture", "ETL / ELT Pipelines", "Delta Lake MERGE", "Incremental Data Loading", "Data Modeling", "Schema Evolution"] },
  { title: "DevOps & Pipeline Reliability", items: ["Git & GitHub", "CI/CD", "Pipeline Monitoring", "Data Quality & Validation", "Workflow Orchestration"] },
];

export const Skills = () => (
  <section id="skills" data-testid="skills-section" className="section">
    <div className="container-x">
      <SectionHead index="02" kicker="Skills" title="The toolkit." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05} className="h-full lg:col-span-2">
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
