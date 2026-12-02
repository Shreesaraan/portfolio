import { toast } from "sonner";

// Renders a real link when `href` is set, otherwise a clearly marked placeholder.
export const SmartLink = ({ href, label, className = "", children, testId, download, external = true }) => {
  if (href) {
    return (
      <a
        href={href}
        className={className}
        data-testid={testId}
        download={download}
        target={external && !download ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={`${className} placeholder-link`}
      data-testid={testId}
      aria-label={`${label} (link not added yet)`}
      onClick={() => toast(`${label} link coming soon`, { description: "Placeholder — set it in src/config/site.js" })}
    >
      {children}
      <span className="ml-2 rounded-sm border border-dashed border-current px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest opacity-80">
        placeholder
      </span>
    </button>
  );
};
