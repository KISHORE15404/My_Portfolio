import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="section">
      <SectionHeading kicker="experience" title="Where I've been testing" />
      <Reveal>
        <div className="glass mb-10 flex flex-wrap items-center gap-4 p-5">
          <span className="rounded-xl bg-gradient-to-br from-emerald to-cyan p-3 text-slate-950">
            <Briefcase size={22} />
          </span>
          <div>
            <h3 className="text-xl font-bold">{experience.role}</h3>
            <p className="text-sm text-muted">
              {experience.company} — {experience.mode}
            </p>
          </div>
          <span className="ml-auto rounded-full border border-emerald/40 bg-emerald/10 px-3 py-1 font-mono text-xs text-emerald">
            {experience.period}
          </span>
        </div>
      </Reveal>

      <div ref={ref} className="relative ml-3 border-l border-line/60 pl-8 sm:ml-6">
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute -left-px top-0 h-full w-0.5 origin-top bg-gradient-to-b from-emerald via-cyan to-violet"
        />
        {experience.points.map((p, i) => (
          <Reveal key={p.title} delay={0.05} className="relative pb-8 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-emerald bg-bg sm:-left-[41px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            </span>
            <div className="glass p-5 transition-colors hover:border-emerald/50">
              <p className="font-mono text-xs text-cyan">{`0${i + 1}`}</p>
              <h4 className="mt-1 font-semibold">{p.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
