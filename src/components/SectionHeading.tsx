import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="font-mono text-sm tracking-widest text-emerald">{`// ${kicker}`}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
    </Reveal>
  );
}
