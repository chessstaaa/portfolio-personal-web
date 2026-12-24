"use client";

import { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "skills", label: "Tech Stack" },
  { id: "projects", label: "Featured Projects" },
  { id: "experience", label: "My Experience" },
  { id: "contact", label: "Contact Me" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Esc returns focus to the toggle; a tap outside the header just closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // The last section above the viewport marker is current; the final section wins at page end.
  useEffect(() => {
    const updateActive = () => {
      const atPageEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atPageEnd) {
        setActive(links[links.length - 1].id);
        return;
      }

      const marker = window.innerHeight * 0.4;
      const current = links.reduce((last, { id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= marker ? id : last;
      }, links[0].id);
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-20 border-b border-border-strong bg-background">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight">CHESTA</a>
        <div className="-mr-2 flex items-center gap-1 lg:hidden">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center rounded-md border border-accent bg-accent px-4 text-sm font-medium text-accent-foreground"
          >
            Contact Me
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-md"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
        <ul
          id="nav-links"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] flex-col gap-2 overflow-y-auto border-b border-border-strong bg-background px-6 py-2 lg:static lg:flex lg:max-h-none lg:flex-row lg:gap-1.5 lg:overflow-visible lg:border-0 lg:p-0`}
        >
          {links.map(({ id, label }) => {
            const isContact = id === "contact";
            const linkStyle =
              isContact
                ? "border-accent bg-accent text-accent-foreground hover:border-border hover:bg-surface-alt hover:text-foreground"
                : active === id
                  ? "border-border bg-surface-alt text-foreground"
                  : "border-transparent text-muted hover:bg-surface-alt hover:text-foreground";
            return (
              <li key={id} className={isContact ? "hidden lg:block" : undefined}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onClick={() => {
                    setOpen(false);
                    setActive(id);
                  }}
                  className={`flex min-h-11 items-center border px-4 text-sm font-medium transition-colors lg:min-h-0 lg:py-2 rounded-md ${linkStyle}`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
