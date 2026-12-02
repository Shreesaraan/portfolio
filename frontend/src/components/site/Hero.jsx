import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, FileDown, MessageSquare } from "lucide-react";
import { EASE } from "./Reveal";
import { HeroPortrait } from "./HeroPortrait";
import { SmartLink } from "./SmartLink";
import { SITE } from "@/config/site";
import { onAnchor } from "@/lib/scroll";

const LINES = [
  { t: "Building" },
  { t: "the systems" },
  { t: "that keep the" },
  { t: "data ", accent: "moving" },
];

const Line = ({ children, i, accent }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className="block"
      initial={{ y: "110%", rotate: 3 }}
      animate={{ y: "0%", rotate: 0 }}
      transition={{ duration: 1.15, ease: EASE, delay: 0.25 + i * 0.12 }}
    >
      {children}
      {accent && <span className="font-serif-i text-[hsl(var(--primary))]">{accent}</span>}
    </motion.span>
  </span>
);

const Fade = ({ children, delay, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const figY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const ghostX = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <section id="top" ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div style={{ x: ghostX }} aria-hidden="true" className="ghost-word pointer-events-none absolute -bottom-5 left-0 select-none whitespace-nowrap font-display text-[24vw] font-extrabold leading-none text-foreground/[0.035]">SHREE</motion.div>
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-72px)] max-w-[1400px] items-center gap-14 px-5 py-14 md:px-10 lg:grid-cols-12 lg:gap-10">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <Fade delay={0.05}>
            <p className="mono-label mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-muted-foreground">
              <span className="text-foreground">{SITE.name}</span>
              <span className="text-[hsl(var(--primary))]">/</span>
              <span>Data Engineer · {SITE.location}</span>
            </p>
          </Fade>
          <h1 id="hero-title" className="font-display text-[clamp(2.3rem,6.2vw,5.5rem)] leading-[0.92] tracking-[-0.03em]">
            <span className="sr-only">{SITE.name}, known as Shree — Data Engineer. </span>
            {LINES.map((l, i) => (
              <Line key={l.t} i={i} accent={l.accent}>{l.t}</Line>
            ))}
          </h1>
          <Fade delay={0.8}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {SITE.role} at {SITE.employer}, growing into data engineering. I work hands-on with Python, SQL,
              Spark and Azure Data Factory — and automate the RunOps work that keeps data platforms healthy.
            </p>
          </Fade>
          <Fade delay={0.95} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" onClick={onAnchor("projects")} data-testid="hero-view-projects-button" className="btn-primary group">
              View projects
              <ArrowDownRight size={18} className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
            </a>
            <SmartLink href={SITE.links.resume} label="Resume" download testId="hero-resume-button" className="btn-ghost">
              <FileDown size={16} /> Download resume
            </SmartLink>
            <a href="#contact" onClick={onAnchor("contact")} data-testid="hero-connect-button" className="btn-ghost">
              <MessageSquare size={16} /> Let's connect
            </a>
          </Fade>
        </motion.div>
        <motion.div
          style={{ y: figY }}
          initial={{ opacity: 0, scale: 0.94, rotateX: 18 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          className="lg:col-span-5"
        >
          <HeroPortrait />
        </motion.div>
      </div>
    </section>
  );
};
