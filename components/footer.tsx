import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

import { SignalTrace } from "@/components/signal-trace";
import { navLinks, personalInfo } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-px mx-auto max-w-6xl py-4 text-accent/40">
        <SignalTrace variant="default" animate={false} className="h-10 opacity-50" />
      </div>

      <div className="container-px mx-auto max-w-6xl pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="#top"
              className="font-mono text-sm font-medium tracking-[0.2em] text-foreground"
            >
              {personalInfo.initials}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {personalInfo.shortName} — Computer Science undergraduate building applied
              ML, computer vision and full-stack systems, with research published at IEEE.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Navigate
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Status
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <p>{personalInfo.availability}</p>
              <p>{personalInfo.location}</p>
              <a
                href={personalInfo.resumeUrl}
                download
                className="text-accent transition-colors hover:text-accent/80"
              >
                Download résumé (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with Next.js, Tailwind CSS & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
