import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { profile } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email.";
    if (message.length < 10) errs.message = "Message should be at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const body = new URLSearchParams({ "form-name": "contact", name, email, message });
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-line/70 bg-bg/50 px-4 py-3 text-sm outline-none transition focus:border-emerald focus:ring-2 focus:ring-emerald/30";

  return (
    <section id="contact" className="section">
      <SectionHeading
        kicker="contact"
        title="Let's build quality together"
        subtitle="Open to QA Automation opportunities and happy to relocate."
      />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            { icon: Phone, label: "Phone", value: profile.phone, href: `tel:+91${profile.phone}` },
            { icon: Linkedin, label: "LinkedIn", value: "kishore-n-qa", href: profile.linkedin },
            { icon: Github, label: "GitHub", value: "KISHORE15404", href: profile.github },
          ].map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="glass group flex items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald/60"
            >
              <span className="rounded-xl bg-emerald/10 p-3 text-emerald transition group-hover:bg-emerald group-hover:text-slate-950">
                <Icon size={20} />
              </span>
              <span>
                <span className="block font-mono text-xs text-muted">{label}</span>
                <span className="break-all text-sm font-medium">{value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-4 p-6" name="contact" aria-label="Contact form">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input id="name" name="name" className={field} placeholder="Your name" aria-invalid={!!errors.name} />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={field}
                placeholder="you@company.com"
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className={field}
                placeholder="Tell me about the role or project..."
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
            </div>
            <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">
              <Send size={16} /> {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            <p role="status" className="min-h-5 text-center text-sm">
              {status === "success" && <span className="text-emerald">Thanks! Your message has been sent.</span>}
              {status === "error" && (
                <span className="text-red-400">
                  Couldn't send right now. Please email me at{" "}
                  <a className="underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
