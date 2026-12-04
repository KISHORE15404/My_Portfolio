import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { certifications, education } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Credentials() {
  return (
    <section id="credentials" className="section">
      <SectionHeading kicker="education" title="Education & certifications" />

      <Reveal>
        <div className="glass mb-6 flex flex-wrap items-center gap-4 p-6">
          <span className="rounded-xl bg-gradient-to-br from-violet to-cyan p-3 text-slate-950">
            <GraduationCap size={24} />
          </span>
          <div>
            <h3 className="text-lg font-bold">{education.degree}</h3>
            <p className="text-sm text-muted">{education.school}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="font-mono text-xs text-muted">{education.period}</p>
            <p className="gradient-text text-xl font-extrabold">{education.grade}</p>
          </div>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <TiltCard className="h-full">
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="glass group flex h-full flex-col p-5 transition-all hover:border-emerald/60 hover:shadow-xl hover:shadow-emerald/10"
              >
                <Award className="mb-3 text-emerald" />
                <h4 className="font-semibold">{c.title}</h4>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                <div className="mt-auto flex items-center justify-between pt-4 font-mono text-xs">
                  <span className="text-cyan">{c.date}</span>
                  <span className="flex items-center gap-1 text-muted group-hover:text-emerald">
                    Verify <ExternalLink size={12} />
                  </span>
                </div>
              </a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
