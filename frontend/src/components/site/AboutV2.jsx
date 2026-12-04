import { FileDown } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { SmartLink } from "./SmartLink";
import { SITE } from "@/config/site";
import { publicAsset } from "@/lib/publicAsset";

const FACTS = [
  ["CURRENT ROLE", "Associate Software Engineer · Accenture"],
  ["TECHNICAL FOCUS", "Data Engineering · Cloud · Distributed Processing"],
  ["CERTIFICATION", "Databricks Certified Data Engineer Associate"],
  ["CORE STACK", "Python · SQL · Spark · Azure"],
];

export const About = () => (
  <section id="about" data-testid="about-section" className="section">
    <div className="container-x">
      <SectionHead index="01" kicker="About" title={<>From raw data to<br />reliable insights.</>} />
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5 lg:col-span-4">
          <div data-testid="about-photo" className="clip-frame relative grid aspect-[4/5] place-items-center overflow-hidden border border-border bg-card">
            <img src={publicAsset("shree-portrait.png")} alt="Portrait of Shree" className="absolute inset-0 h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(7,11,20,0.55))]" aria-hidden="true" />
          </div>
        </Reveal>
        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">I'm Shree, an Associate Software Engineer at Accenture working in the data engineering ecosystem.</p>
            <p className="mt-6 text-base text-muted-foreground md:text-lg">I build Python-based automation for data platform operations and work with Azure Data Factory, Spark and Databricks.</p>
            <p className="mt-6 text-base text-muted-foreground md:text-lg">I enjoy solving problems at the intersection of data processing, distributed systems and cloud engineering.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 grid border-t border-border sm:grid-cols-2">
              {FACTS.map(([label, value, note]) => (
                <div key={label} className="border-b border-border py-5 sm:pr-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</dt>
                  <dd className="mt-2">{value}</dd>
                  {note && <dd className="mt-1 text-sm text-muted-foreground">{note}</dd>}
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              {/* <a href="#projects" onClick={onAnchor("projects")} data-testid="about-project-cta" className="btn-primary">See featured project <ArrowRight className="h-4 w-4" /></a> */}
              <SmartLink href={SITE.links.resume} label="Resume" download testId="about-resume-cta" className="btn-ghost"><FileDown size={16} /> Download resume</SmartLink>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
