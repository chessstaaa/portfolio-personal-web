"use client";

import { useState } from "react";
import { skills } from "@/data/skills";

const MOBILE_VISIBLE = 12;
const TABLET_VISIBLE = 16;

export default function TechStack() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <h2 className="mb-10 text-3xl font-semibold tracking-tight">TECH STACK</h2>
      <ul id="tech-stack-list" className="flex flex-wrap justify-center gap-3">
        {skills.map(({ name, icon: Icon, mono }, i) => (
          // Show 12 items on mobile and 16 on tablet until the list is expanded.
          <li
            key={name}
            className={`${!showAll && i >= MOBILE_VISIBLE ? "max-sm:hidden" : ""} ${
              !showAll && i >= TABLET_VISIBLE ? "sm:max-md:hidden" : ""
            } flex items-center gap-2.5 rounded-lg bg-surface px-4 py-2.5 text-sm lg:text-base font-medium`}
          >
            {Icon ? (
              <Icon aria-hidden className="size-5 shrink-0 text-accent-text" />
            ) : (
              <span aria-hidden className="grid h-5 min-w-5 shrink-0 place-items-center rounded border border-accent-text px-1 text-[10px] font-bold leading-none text-accent-text">
                {mono}
              </span>
            )}
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center md:hidden">
        <button
          type="button"
          aria-controls="tech-stack-list"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className="rounded-lg border border-border-strong px-5 py-2.5 font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          {showAll ? "Show less" : "Show all"}
        </button>
      </div>
    </section>
  );
}
