"use client";

import { useState } from "react";
import { experiences } from "@/data/experiences";
import { skills } from "@/data/skills";
import CarouselControls from "./CarouselControls";
import { useSwipe } from "./useSwipe";

export default function Experience() {
  const [index, setIndex] = useState(0);
  const e = experiences[index];
  const swipe = useSwipe(() => setIndex((i) => Math.max(i - 1, 0)), () => setIndex((i) => Math.min(i + 1, experiences.length - 1)));

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-4">
        <h2 className="text-3xl font-semibold tracking-tight">MY EXPERIENCE</h2>
        <CarouselControls index={index} total={experiences.length} noun="experience" onChange={setIndex} />
      </div>
      <p className="sr-only" aria-live="polite">
        {`Experience ${index + 1} of ${experiences.length}: ${e.role}, ${e.company}`}
      </p>
      <div className="touch-pan-y" {...swipe}>
        <article className="grid gap-4 rounded-2xl border border-border-strong bg-surface p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-10">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{e.role}</h3>
            <p className="font-medium text-accent-text">{e.company}</p>
            {e.type && (
              <p className="text-sm font-medium text-muted text-pretty">
                {e.type}
              </p>
            )}
            <p className="mt-4 max-w-[58ch] leading-relaxed text-muted text-justify">{e.description}</p>
            {e.technologies && e.technologies.length > 0 && (
              <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-3">
                {e.technologies.map((technology) => {
                  const skill = skills.find(({ name }) => name === technology);
                  if (!skill) return null;

                  const Icon = skill.icon;
                  return (
                    <li key={technology} title={technology}>
                      {Icon ? (
                        <Icon aria-hidden className="size-6 text-accent-text" />
                      ) : (
                        <span
                          aria-hidden
                          className="grid size-6 place-items-center rounded border border-accent-text px-0.5 text-[10px] font-bold leading-none text-accent-text"
                        >
                          {skill.mono}
                        </span>
                      )}
                      <span className="sr-only">{technology}</span>
                    </li>
                  );
                })}
              </ul>
            )}
            {(e.type === "Internship" || e.type === "Bootcamp") && e.certificateUrl && (
              <a
                href={e.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-accent bg-accent px-5 py-2.5 font-medium text-accent-foreground transition hover:brightness-110 md:w-fit"
              >
                View Certificate
              </a>
            )}
          </div>
          <div className="text-sm font-medium text-muted md:text-right">
            <p className="tabular-nums text-foreground">{e.period}</p>
            <p>{e.location}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
