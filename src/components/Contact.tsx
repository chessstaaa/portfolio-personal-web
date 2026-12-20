import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const socials = [
  { href: "https://github.com/chessstaaa", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/chessstaa/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://instagram.com/chessstaa", label: "Instagram", icon: FaInstagram },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-20 md:py-28">
        <h2 className="max-w-[65ch] text-3xl font-semibold tracking-tight text-accent">MY CONTACT.</h2>
        <p className="max-w-[65ch] text-lg leading-relaxed text-muted">
          Here are several ways to get in touch with me through social media. I&apos;d love to hear from you.
          Let&apos;s work together!
        </p>
        <ul className="flex flex-wrap gap-3">
          {socials.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-border-strong bg-background px-5 py-3 font-medium transition-colors hover:border-accent hover:text-accent"
              >
                <Icon aria-hidden className="size-5 text-accent-secondary" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
