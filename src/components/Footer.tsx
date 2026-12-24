import { FaArrowUp, FaDownload, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const email = "adabichestadarrell@gmail.com";
const cv = "https://drive.google.com/file/d/1YEMwTHOeT_cdX9kqm1NxNqJOyGToTSfT/view?usp=sharing";

const socials = [
  { href: "https://github.com/chessstaaa", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/chessstaa/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://instagram.com/chessstaa", label: "Instagram", icon: FaInstagram },
];

const button =
  "inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg border px-5 py-3 text-sm font-medium transition-colors lg:text-base";

// Cache Components forbids a bare new Date() during prerender; a cached read is allowed.
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-surface-alt">
      <div className="mx-auto flex max-w-6xl flex-col px-6 pb-10 pt-8 md:pt-10">
        <div className="flex justify-end text-sm">
          <a href="#home" className="group inline-flex shrink-0 min-h-11 items-center gap-3 whitespace-nowrap font-medium uppercase">
            Back to top
            <span className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground transition group-hover:brightness-125">
              <FaArrowUp aria-hidden />
            </span>
          </a>
        </div>

        <div className="mt-16 md:mt-24">
          <p className="text-xs sm:text-base font-medium uppercase tracking-wide">Open to software engineering &amp; data roles</p>
          <h2 className="mt-3 text-[clamp(3rem,18vw,14rem)] font-semibold leading-[0.9] tracking-tighter whitespace-nowrap">
            LET&apos;S TALK
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-8 md:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <ul className="order-2 flex flex-wrap gap-3 lg:order-1">
            <li className="w-full sm:w-auto">
              <a
                href={cv}
                target="_blank"
                rel="noreferrer"
                className={`${button} w-full border-accent bg-accent text-accent-foreground hover:brightness-110 sm:w-auto`}
              >
                <FaDownload aria-hidden /> Download CV
              </a>
            </li>
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={href} className="w-full sm:w-auto">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${button} w-full border-foreground/40 bg-transparent hover:bg-accent hover:text-accent-foreground sm:w-auto`}
                >
                  <Icon aria-hidden className="size-4" /> {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${email}`}
            className="order-1 inline-flex min-h-11 items-center wrap-break-word text-lg font-medium underline underline-offset-4 lg:order-2 lg:text-right"
          >
            {email}
          </a>
        </div>
      </div>
      <div className="border-t border-border-strong bg-background px-6 py-3 text-center text-sm text-muted">
        © <CurrentYear /> chesta. all rights reserved.
      </div>
    </footer>
  );
}
