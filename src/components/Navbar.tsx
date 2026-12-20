"use client";

import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact Me" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // A section counts as current while it crosses the band around 40% down the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-border-strong bg-background">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight">CHESTA</a>
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-md lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
        </button>
        <ul
          id="nav-links"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] flex-col overflow-y-auto border-b border-border-strong bg-background px-6 py-2 lg:static lg:flex lg:max-h-none lg:flex-row lg:gap-1 lg:overflow-visible lg:border-0 lg:p-0`}
        >
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-11 items-center rounded-md border px-3 text-sm font-medium transition-colors lg:min-h-0 lg:py-2 ${
                  active === id ? "border-accent bg-accent text-accent-foreground" : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
