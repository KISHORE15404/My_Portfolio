import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/resume";

const COMMAND = "npx playwright test";
const OUTPUT = [
  { t: "Running 370+ tests using 4 workers", c: "text-muted" },
  { t: "✓ ui › login flow ........................ 1.2s", c: "text-emerald" },
  { t: "✓ api › GET /products .................... 0.3s", c: "text-emerald" },
  { t: "✓ a11y › homepage has no violations ...... 0.8s", c: "text-emerald" },
  { t: "✓ e2e › checkout journey ................. 2.1s", c: "text-emerald" },
  { t: "All tests passed ✔  Allure report ready", c: "text-cyan" },
];

function Terminal() {
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState(0);

  useEffect(() => {
    let i = 0;
    let timer: number;
    const loop = () => {
      setTyped("");
      setLines(0);
      i = 0;
      const type = window.setInterval(() => {
        i++;
        setTyped(COMMAND.slice(0, i));
        if (i >= COMMAND.length) {
          clearInterval(type);
          let l = 0;
          const out = window.setInterval(() => {
            l++;
            setLines(l);
            if (l >= OUTPUT.length) {
              clearInterval(out);
              timer = window.setTimeout(loop, 4500);
            }
          }, 550);
        }
      }, 70);
    };
    loop();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="glass overflow-hidden font-mono text-[13px] shadow-2xl shadow-emerald/10" aria-label="Simulated test run">
      <div className="flex items-center gap-2 border-b border-line/60 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-emerald" />
        <span className="ml-3 text-xs text-muted">qa-terminal — simulated run</span>
      </div>
      <div className="min-h-[190px] space-y-1 p-4">
        <p>
          <span className="text-violet">$</span> {typed}
          <span className="animate-blink">▍</span>
        </p>
        {OUTPUT.slice(0, lines).map((o) => (
          <motion.p key={o.t} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={o.c}>
            {o.t}
          </motion.p>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % profile.taglines.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-16 pt-28 sm:px-8">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
          >
            Hi, I'm <span className="gradient-text">{profile.name}</span>
            <br />
            <span className="text-3xl font-bold text-fg/90 sm:text-4xl">{profile.role}</span>
          </motion.h1>

          <div className="mt-5 h-8 font-mono text-lg text-cyan sm:text-xl">
            <AnimatePresence mode="wait">
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="inline-block"
              >
                &gt; {profile.taglines[idx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-5 max-w-xl text-muted"
          >
            I build reliable, scalable test automation that catches bugs before users do, from Playwright frameworks to CI/CD
            pipelines with rich reporting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href={profile.resume} download className="btn-primary">
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-ghost !px-3.5">
              <Github size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn-ghost !px-3.5">
              <Linkedin size={18} />
            </a>
          </motion.div>

          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} className="text-emerald" /> {profile.location}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="relative animate-float">
            <div className="absolute -inset-2 animate-spinSlow rounded-full bg-[conic-gradient(from_0deg,#10b981,#22d3ee,#8b5cf6,#10b981)] blur-[2px]" />
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-emerald/30 to-violet/30 blur-2xl" />
            <img
              src={profile.photo}
              alt="Portrait of Kishore N"
              className="relative h-56 w-56 rounded-full border-4 border-bg object-cover object-top sm:h-64 sm:w-64"
            />
          </div>
          <div className="w-full max-w-md">
            <Terminal />
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-float text-muted hover:text-emerald md:block"
      >
        <ArrowDown />
      </a>
    </section>
  );
}
