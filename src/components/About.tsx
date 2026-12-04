import { profile, stats } from "../data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Counter from "./Counter";
import TiltCard from "./TiltCard";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading kicker="about" title="Quality is a mindset, automation is the tool" />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>
          <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {[
              ["Location", profile.location],
              ["Availability", profile.relocate],
              ["Notice period", "45 Days"],
              ["Education", "B.Tech AI & Data Science"],
            ].map(([k, v]) => (
              <li key={k} className="glass px-4 py-3">
                <span className="block font-mono text-xs text-emerald">{k}</span>
                <span className="font-medium">{v}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <TiltCard className="glass h-full p-5">
                <p className="gradient-text text-4xl font-extrabold">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
