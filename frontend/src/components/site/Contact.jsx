import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Github, Linkedin, Loader2 } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { SmartLink } from "./SmartLink";
import { SITE } from "@/config/site";

const EMPTY = { name: "", email: "", subject: "", message: "" };
const WEB3FORMS_ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;

const CHANNELS = [
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, href: SITE.links.linkedin },
  { key: "github", label: "GitHub", icon: Github, href: SITE.links.github },
];

const Field = ({ id, label, textarea, ...rest }) => {
  const C = textarea ? "textarea" : "input";
  return (
    <label htmlFor={id} className="block">
      <span className="mono-label text-muted-foreground">{label}</span>
      <C id={id} name={id} data-testid={`contact-form-${id}`} className="field" rows={textarea ? 5 : undefined} {...rest} />
    </label>
  );
};

export const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (!WEB3FORMS_ACCESS_KEY) {
        throw new Error("Add your Web3Forms access key to frontend/.env.local and restart the frontend.");
      }

      const body = new FormData();
      body.append("access_key", WEB3FORMS_ACCESS_KEY);
      body.append("name", form.name.trim());
      body.append("email", form.email.trim());
      body.append("subject", form.subject.trim() || `Portfolio message from ${form.name.trim()}`);
      body.append("message", form.message.trim());
      body.append("from_name", "Shreesaraan Devarajan Portfolio");
      body.append("botcheck", "");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body,
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Web3Forms could not deliver your message.");
      }

      toast.success("Message sent", { description: "Thanks — I'll get back to you soon." });
      setForm(EMPTY);
    } catch (err) {
      toast.error("Couldn't send message", {
        description: err instanceof TypeError
          ? "Could not reach Web3Forms. Check your internet connection and try again."
          : err.message || "Please try again shortly.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHead id="contact-title" index="07" kicker="Contact" title="Let's talk" accent="data engineering." />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Hiring for a data engineering role, or want to compare notes on pipelines? Send a message or reach out on any channel.
            </p>
          </Reveal>
          <ul className="mt-10 border-t border-border">
            {CHANNELS.map((c, i) => (
              <Reveal as="li" key={c.key} delay={i * 0.05} className="border-b border-border">
                <SmartLink href={c.href} label={c.label} download={c.download} external={c.key !== "email"} testId={`contact-link-${c.key}`} className="channel group">
                  <c.icon size={18} className="text-[hsl(var(--primary))]" />
                  <span className="flex-1 text-left font-display text-xl">{c.label}</span>
                  <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </SmartLink>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1} className="md:col-span-7">
          <form onSubmit={submit} className="space-y-6 rounded-2xl border border-border bg-[hsl(var(--card)/0.6)] p-6 md:p-10" data-testid="contact-form">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Name" required maxLength={120} value={form.name} onChange={set("name")} autoComplete="name" />
              <Field id="email" label="Email" type="email" required maxLength={200} value={form.email} onChange={set("email")} autoComplete="email" />
            </div>
            <Field id="subject" label="Subject (optional)" maxLength={200} value={form.subject} onChange={set("subject")} />
            <Field id="message" label="Message" textarea required maxLength={5000} value={form.message} onChange={set("message")} />
            <button type="submit" disabled={busy} className="btn-primary w-full justify-center sm:w-auto" data-testid="contact-form-submit-button">
              {busy ? <Loader2 size={18} className="animate-spin" /> : null}
              {busy ? "Sending…" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
