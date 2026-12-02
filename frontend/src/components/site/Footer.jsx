import { ArrowUp } from "lucide-react";
import { LogoMark } from "./Logo";
import { SITE } from "@/config/site";
import { onAnchor } from "@/lib/scroll";

export const Footer = () => (
  <footer className="relative overflow-hidden border-t border-border px-5 pb-10 pt-16 md:px-10">
    <p className="select-none font-display text-[22vw] leading-[0.8] tracking-[-0.05em] text-foreground/[0.06]" aria-hidden="true">
      {SITE.alias}
    </p>
    <div className="mx-auto mt-10 flex max-w-[1400px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <LogoMark className="h-7 w-7" />
        <p className="text-sm text-muted-foreground">© 2026 {SITE.name} · Data Engineer · {SITE.location}</p>
      </div>
      <a href="#top" onClick={onAnchor("top")} data-testid="footer-back-to-top" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
        Back to top <ArrowUp size={14} />
      </a>
    </div>
  </footer>
);
