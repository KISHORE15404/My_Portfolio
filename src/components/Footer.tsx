import { ArrowUp } from "lucide-react";
import { navItems, profile } from "../data/resume";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line/50 bg-bg/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} <span className="gradient-text font-semibold">{profile.name}</span> · QA Automation Engineer
        </p>
        <ul className="flex flex-wrap justify-center gap-4 text-sm text-muted">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="hover:text-emerald">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" aria-label="Back to top" className="btn-ghost !p-2.5">
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
