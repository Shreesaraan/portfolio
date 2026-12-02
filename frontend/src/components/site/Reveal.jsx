import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  );
};

export const SectionHead = ({ index, kicker, title, accent, id }) => (
  <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
    <Reveal className="md:col-span-3">
      <p className="mono-label flex items-center gap-3 text-[hsl(var(--primary))]">
        <span>{index}</span>
        <span className="h-px w-10 bg-current opacity-60" />
        <span className="text-muted-foreground">{kicker}</span>
      </p>
    </Reveal>
    <Reveal delay={0.08} className="md:col-span-9">
      <h2 id={id} className="font-display text-3xl leading-[1.02] sm:text-4xl lg:text-5xl">
        {title} {accent && <span className="font-serif-i text-[hsl(var(--primary))]">{accent}</span>}
      </h2>
    </Reveal>
  </div>
);
