"use client";

import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";
import Photo from "./Photo";

const arrow =
  "grid size-10 place-items-center rounded-lg border border-border-strong transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-40";

export default function Portfolio() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const many = projects.length > 1;

  return (
    <section id="portfolio" className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="mb-10 flex items-center justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-tight">MY PORTFOLIO</h2>
        {many && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted tabular-nums">
              {index + 1} / {projects.length}
            </span>
            <button type="button" aria-label="Previous project" disabled={index === 0} onClick={() => setIndex(index - 1)} className={arrow}>
              <FaChevronLeft aria-hidden />
            </button>
            <button type="button" aria-label="Next project" disabled={index === projects.length - 1} onClick={() => setIndex(index + 1)} className={arrow}>
              <FaChevronRight aria-hidden />
            </button>
          </div>
        )}
      </div>
      <div aria-live="polite">
        <article className="grid overflow-hidden rounded-2xl border border-border-strong bg-background md:grid-cols-2">
          <Photo
            src={project.image}
            alt={`${project.title} project screenshot`}
            shape="aspect-[4/3] border-b border-border-strong md:h-full md:border-b-0 md:border-r"
          />
          <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
            <h3 className="text-2xl font-semibold tracking-tight uppercase md:text-3xl">{project.title}</h3>
            <div className="flex justify-between gap-4 text-sm font-medium uppercase text-muted">
              <p>{project.category}</p>
              <p>{project.date}</p>
            </div>
            <p className="max-w-[60ch] leading-relaxed text-muted">{project.description}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-medium text-accent-foreground transition hover:brightness-110"
              >
                <FaGithub aria-hidden /> REPOSITORY
              </a>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-lg border border-border-strong px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
      </div>
    </section>
  );
}
