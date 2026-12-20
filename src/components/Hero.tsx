import { FaArrowDown } from "react-icons/fa";
import Photo from "./Photo";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-6 py-10 md:grid-cols-2 md:gap-10 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
    >
      <div className="hero-in flex flex-col items-start gap-5">
        <p className="text-muted">Welcome! My name is</p>
        <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl md:text-5xl lg:text-7xl">
          DARRELL CHESTA ADABI
        </h1>
        <p className="text-2xl font-medium text-accent-text">SOFTWARE ENGINEER.</p>
        <p className="max-w-[60ch] text-lg leading-relaxed text-muted">
          Computer Engineering graduate passionate about building scalable web applications and transforming raw
          datasets into actionable insights. Focused on full-stack web development, exploratory data analysis, and clear
          data visualization to create impactful digital solutions.
        </p>
        {/* shortcut: CV button removed until the file exists; restore it as <a href="/cv.pdf"> beside this one. */}
        <a
          href="#portfolio"
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-accent bg-accent px-6 py-3 font-medium text-accent-foreground transition hover:brightness-110"
        >
          MY PORTFOLIO <FaArrowDown aria-hidden />
        </a>
      </div>
      <Photo src="ImgAssets/me-hero.jpg" priority className="max-w-sm justify-self-center sm:max-w-md md:max-w-none" />
    </section>
  );
}
