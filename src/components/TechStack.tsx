"use client";

import { useState } from "react";
import { skills } from "@/data/skills";

const MOBILE_VISIBLE = 10;

export default function TechStack() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <h2 className="mb-10 text-3xl font-semibold tracking-tight text-accent">TECH STACK</h2>
      <ul id="tech-stack-list" className="flex flex-wrap gap-3">
        {skills.map(({ name, icon: Icon, mono }, i) => (
          // Collapsing only applies on small screens, as on the old site.
          <li
            key={name}
            className={`${!showAll && i >= MOBILE_VISIBLE ? "max-sm:hidden" : ""} flex items-center gap-2.5 rounded-lg border border-border-strong bg-surface px-4 py-2.5 font-medium`}
          >
            {Icon ? (
              <Icon aria-hidden className="size-5 shrink-0 text-accent-secondary" />
            ) : (
              <span aria-hidden className="grid h-5 min-w-5 shrink-0 place-items-center rounded bg-foreground px-1 text-[10px] font-bold leading-none text-background">
                {mono}
              </span>
            )}
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 sm:hidden">
        <button
          type="button"
          aria-controls="tech-stack-list"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className="rounded-lg border border-border-strong px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent"
        >
          {showAll ? "Show less" : "Show all"}
        </button>
      </div>
    </section>
  );
}
