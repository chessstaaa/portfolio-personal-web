"use client";

import Image from "next/image";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";
import CarouselControls from "./CarouselControls";
import { useSwipe } from "./useSwipe";

export default function PortfolioView({ projects }: { projects: (Project & { hasImage: boolean })[] }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const swipe = useSwipe(() => setIndex((i) => Math.max(i - 1, 0)), () => setIndex((i) => Math.min(i + 1, projects.length - 1)));

  return (
    <section id="projects" className="bg-surface-alt">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-4">
          <h2 className="text-3xl font-bold tracking-tight">FEATURED PROJECTS</h2>
          <CarouselControls index={index} total={projects.length} noun="project" onChange={setIndex} />
        </div>
        <div aria-live="polite" className="touch-pan-y" {...swipe}>
          <article className="grid overflow-hidden rounded-2xl border border-border-strong bg-background md:grid-cols-2">
            {project.hasImage && (
              <Image
                src={`/${project.image}`}
                alt={`${project.title} project screenshot`}
                width={1200}
                height={900}
                className="aspect-4/3 w-full border-b border-border-strong object-cover md:h-full md:border-b-0 md:border-r"
              />
            )}
            {!project.hasImage && (
              <div
                role="img"
                aria-label="Image unavailable"
                className="grid aspect-4/3 w-full place-items-center border-b border-border-strong bg-white text-sm text-muted md:h-full md:border-b-0 md:border-r"
              >
                image unavailable
              </div>
            )}
            <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
              <h3 className="text-2xl font-semibold tracking-tight uppercase md:text-3xl">{project.title}</h3>
              <div className="flex justify-between gap-4 text-sm font-medium uppercase text-muted">
                <p>{project.category}</p>
                <p>{project.date}</p>
              </div>
              <p className="max-w-[60ch] leading-relaxed text-muted text-justify text-base md:text-sm lg:text-base">{project.description}</p>
              <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-center">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent bg-accent px-5 py-2.5 text-base font-medium text-accent-foreground transition hover:brightness-110 md:w-auto md:text-xs lg:text-base"
                  >
                    <FaGithub aria-hidden /> Repository
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center rounded-lg border border-border-strong px-5 py-2.5 font-medium transition-colors hover:bg-accent hover:text-accent-foreground md:w-auto md:text-xs lg:text-base">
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
