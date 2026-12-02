const ITEMS = ["Python", "SQL", "Apache Spark", "PySpark", "Hadoop", "Databricks", "Azure Data Factory", "ADLS Gen2", "HiveQL", "Kafka", "Medallion architecture", "RunOps automation"];

export const Marquee = () => (
  <div className="relative overflow-hidden border-y border-border py-6" aria-label="Technologies" data-testid="tech-marquee">
    <div className="marquee-track flex w-max">
      {[0, 1].map((k) => (
        <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
          {ITEMS.map((t) => (
            <li key={t} className="flex items-center font-display text-2xl tracking-tight text-foreground/80 md:text-4xl">
              <span className="px-8">{t}</span>
              <span className="font-serif-i text-[hsl(var(--primary))]">✳</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);
