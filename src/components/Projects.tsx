import { ExternalLink, FileBarChart, Github, GitBranch } from "lucide-react";
import { project } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function Pipeline() {
  return (
    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center" aria-label="CI/CD pipeline">
      {project.pipeline.map((s, i) => (
        <div key={s.label} className="flex flex-1 flex-col items-center gap-3 md:flex-row">
          <div
            className="w-full animate-pulseNode rounded-xl border border-emerald/50 bg-emerald/10 px-4 py-3 text-center"
            style={{ animationDelay: `${i * 0.8}s` }}
          >
            <p className="flex items-center justify-center gap-2 text-sm font-semibold">
              <GitBranch size={14} className="text-emerald" /> {s.label}
            </p>
            <p className="font-mono text-[11px] text-muted">{s.sub}</p>
          </div>
          {i < project.pipeline.length - 1 && (
            <div className="relative h-6 w-0.5 overflow-hidden bg-line md:h-0.5 md:w-10">
              <span
                className="absolute inset-0 animate-pulse bg-gradient-to-r from-emerald to-cyan"
                style={{ animationDelay: `${i * 0.8}s` }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading kicker="projects" title="Featured project" />
      <Reveal>
        <article className="glass overflow-hidden p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold">{project.name}</h3>
              <p className="mt-3 text-muted">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn-ghost">
                <Github size={16} /> Repository
              </a>
              <a href={project.report} target="_blank" rel="noreferrer" className="btn-primary">
                <FileBarChart size={16} /> Live Allure Report <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="my-8 rounded-2xl border border-line/60 bg-bg/40 p-5">
            <p className="mb-4 font-mono text-xs text-emerald">// CI/CD pipeline</p>
            <Pipeline />
          </div>

          <ul className="grid gap-4 md:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-emerald to-cyan" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </article>
      </Reveal>
    </section>
  );
}
