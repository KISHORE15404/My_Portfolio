import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { skillGroups } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        kicker="skills"
        title="Test suite: all green"
        subtitle="Tools and methods I use to ship quality, grouped like passing test suites."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.08}>
            <TiltCard className="glass h-full p-5 transition-shadow hover:shadow-xl hover:shadow-emerald/10">
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={18} className="shrink-0 text-emerald" /> {g.title}
                </h3>
                <span className="shrink-0 rounded-md bg-emerald/10 px-2 py-0.5 font-mono text-[11px] text-emerald">
                  {g.items.length} passed
                </span>
              </div>
              <div className="mb-4 h-1 overflow-hidden rounded bg-line/50">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald to-cyan"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.2 }}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="chip">
                    {it}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
