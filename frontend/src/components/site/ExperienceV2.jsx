import { Reveal, SectionHead } from "./Reveal";

const RESPONSIBILITIES = [
  {
    title: "ADF Metadata Automation",
    description: "Developed Python-based automation to retrieve and process Azure Data Factory pipeline metadata, streamlining job monitoring and operational workflows.",
  },
  {
    title: "Upstream Source Validation",
    description: "Automated pre-execution validation of upstream data sources across multiple external systems to identify missing dependencies before pipeline execution.",
  },
  {
    title: "Catalog & Audit Management",
    description: "Automated catalog table creation and audit-table maintenance to support consistent metadata tracking and pipeline execution records.",
  },
  {
    title: "Incident & Notification Automation",
    description: "Integrated automated incident creation and email notifications to communicate pipeline failures and operational events to relevant teams.",
  },
  {
    title: "Failed Pipeline Recovery",
    description: "Implemented automated failed-job retriggering workflows to reduce manual intervention and streamline pipeline recovery.",
  },
];

export const Experience = () => (
  <section id="experience" data-testid="experience-section" className="section">
    <div className="container-x">
      <SectionHead index="03" kicker="Experience" title="Where I work." />
      <div className="grid gap-10 md:grid-cols-12">
        <ol className="border-t border-border md:col-span-8">
          {RESPONSIBILITIES.map((item, i) => (
            <li key={item.title} data-testid={`experience-item-${i + 1}`} className="border-b border-border">
              <Reveal className="grid gap-4 py-6 sm:grid-cols-12 sm:items-start">
                <span className="font-mono text-xs text-[hsl(var(--primary))] sm:col-span-1">0{i + 1}</span>
                <div className="sm:col-span-11">
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="font-display text-xl font-bold uppercase">Associate Software Engineer</p>
            <p className="mt-1 text-[hsl(var(--primary))]">Accenture · India</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground" data-testid="experience-dates">
              September 2024 – Present
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">Working in data platform operations and automation, developing Python-based solutions to streamline Azure Data Factory workflows, improve pipeline reliability and automate repetitive RunOps activities.</p>
            <h3 className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em]">Technology Stack</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Python · SQL · Azure Data Factory · Databricks · Apache Spark · PySpark · ADLS Gen2</p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
