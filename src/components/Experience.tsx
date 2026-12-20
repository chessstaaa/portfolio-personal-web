import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <h2 className="mb-10 text-3xl font-semibold tracking-tight text-accent">MY EXPERIENCE</h2>
      <ol className="flex flex-col gap-4">
        {experiences.map((e) => (
          <li
            key={`${e.role}-${e.company}`}
            className="grid gap-4 rounded-2xl border border-border-strong bg-surface p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-8"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold tracking-tight">{e.role}</h3>
              <p className="font-medium text-accent">{e.company}</p>
              <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{e.description}</p>
            </div>
            <div className="text-sm font-medium text-muted md:text-right">
              <p className="tabular-nums text-foreground">{e.period}</p>
              <p>{e.location}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
