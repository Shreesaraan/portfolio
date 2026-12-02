import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { SmartLink } from "./SmartLink";
import { SITE } from "@/config/site";
import { publicAsset } from "@/lib/publicAsset";

const CredentialBadge = () => (
  <img
    src={publicAsset("databricks-badge.png")}
    alt="Databricks Certified Data Engineer Associate badge"
    className="relative z-10 max-h-[240px] w-auto max-w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.25)]"
  />
);

export const Credentials = () => (
  <section id="credentials" data-testid="credentials-section" className="section">
    <div className="container-x">
      <SectionHead index="04" kicker="Credentials" title="Certified on Databricks." />
      <Reveal>
        <motion.article whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} data-testid="credential-databricks" className="grid overflow-hidden rounded-[28px] border border-border bg-card text-card-foreground shadow-xl shadow-black/5 md:grid-cols-12">
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden border-b border-border bg-background/70 p-8 md:col-span-4 md:border-b-0 md:border-r">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,hsl(var(--primary)/0.12),transparent_68%)]" aria-hidden="true" />
            <CredentialBadge />
          </div>
          <div className="p-7 md:col-span-8 md:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[hsl(var(--primary))]">Databricks</p>
            <h3 data-testid="credential-title" className="mt-4 font-display text-3xl leading-tight md:text-4xl">Databricks Certified Data Engineer Associate</h3>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">Associate-level certification covering data engineering on the Databricks lakehouse platform.</p>
            <SmartLink href={SITE.links.certification} label="Credential verification" testId="credential-verify-link" className="btn-primary mt-8">View credential <ArrowUpRight size={16} /></SmartLink>
          </div>
        </motion.article>
      </Reveal>
    </div>
  </section>
);
