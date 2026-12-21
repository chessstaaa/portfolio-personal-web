"use client";

import { useState } from "react";
import { experiences } from "@/data/experiences";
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
      <div aria-live="polite" className="touch-pan-y" {...swipe}>
        <article className="grid gap-4 rounded-2xl border border-border-strong bg-surface p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-10">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{e.role}</h3>
            <p className="font-medium text-accent-text">{e.company}</p>
            {e.type && (
              <p className="text-sm font-medium text-muted">
                {e.type}{e.program ? ` · ${e.program}` : ""}
              </p>
            )}
            <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{e.description}</p>
            {(e.type === "Internship" || e.type === "Bootcamp") && e.certificateUrl && (
              <a
                href={e.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex w-fit items-center rounded-lg border border-accent bg-accent px-5 py-2.5 font-medium text-accent-foreground transition hover:brightness-110"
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
