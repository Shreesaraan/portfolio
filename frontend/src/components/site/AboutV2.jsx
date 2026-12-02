import { ArrowRight, FileDown } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { SmartLink } from "./SmartLink";
import { SITE } from "@/config/site";
import { onAnchor } from "@/lib/scroll";
import { publicAsset } from "@/lib/publicAsset";

const FACTS = [
  ["Role", SITE.role, SITE.employer],
  ["Focus", "Scalable data pipelines", "Batch and streaming"],
  ["Credential", "Databricks Data Engineer Associate", "Associate certification"],
  ["Location", SITE.location, "India"],
];

export const About = () => (
  <section id="about" data-testid="about-section" className="section">
    <div className="container-x">
      <SectionHead index="01" kicker="About" title={<>Data engineer,<br />pipeline builder.</>} />
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5 lg:col-span-4">
          <div data-testid="about-photo" className="clip-frame relative grid aspect-[4/5] place-items-center overflow-hidden border border-border bg-card">
            <img src={publicAsset("shree-portrait.png")} alt="Portrait of Shree" className="absolute inset-0 h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(7,11,20,0.55))]" aria-hidden="true" />
          </div>
        </Reveal>
        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">I'm Shree, a Data Engineer focused on building scalable pipelines that move data reliably from source to analytics.</p>
            <p className="mt-6 text-base text-muted-foreground md:text-lg">My professional experience includes data platform and RunOps automation at Accenture. My featured portfolio project streams crypto market data from the CoinGecko API through Kafka into a Bronze and Silver Delta Lake on Azure Data Lake Storage Gen2.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 grid border-t border-border sm:grid-cols-2">
              {FACTS.map(([label, value, note]) => (
                <div key={label} className="border-b border-border py-5 sm:pr-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</dt>
                  <dd className="mt-2">{value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{note}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" onClick={onAnchor("projects")} data-testid="about-project-cta" className="btn-primary">See featured project <ArrowRight className="h-4 w-4" /></a>
              <SmartLink href={SITE.links.resume} label="Resume" download testId="about-resume-cta" className="btn-ghost"><FileDown size={16} /> Download resume</SmartLink>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
