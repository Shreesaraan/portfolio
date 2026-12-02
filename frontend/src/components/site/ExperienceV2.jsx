import { Reveal, SectionHead } from "./Reveal";
import { SITE } from "@/config/site";

const RESPONSIBILITIES = [
  "Automating job metadata retrieval across Azure Data Factory workflows.",
  "Checking upstream sources before pipeline runs.",
  "Automating catalog table creation and audit-table maintenance.",
  "Automating incident and email notifications for pipeline events.",
  "Supporting failed-job retriggering in RunOps workflows.",
];

export const Experience = () => (
  <section id="experience" data-testid="experience-section" className="section">
    <div className="container-x">
      <SectionHead index="03" kicker="Experience" title="Where I work." />
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="font-display text-2xl">{SITE.role}</p>
            <p className="mt-1 text-[hsl(var(--primary))]">{SITE.employer} · {SITE.location}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground" data-testid="experience-dates">
              {SITE.experienceDates || "[Add dates]"}
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">Hands-on data platform and RunOps automation using Python, SQL, Spark/PySpark, Hadoop, Databricks, Azure Data Factory, ADLS Gen2, HiveQL, and Kafka.</p>
          </div>
        </Reveal>
        <ol className="border-t border-border md:col-span-8">
          {RESPONSIBILITIES.map((item, i) => (
            <li key={item} data-testid={`experience-item-${i + 1}`} className="border-b border-border">
              <Reveal className="grid gap-4 py-6 sm:grid-cols-12 sm:items-start">
                <span className="font-mono text-xs text-[hsl(var(--primary))] sm:col-span-1">0{i + 1}</span>
                <p className="leading-relaxed sm:col-span-11">{item}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
