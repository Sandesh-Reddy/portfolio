"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { SignalTrace, type SignalVariant } from "@/components/signal-trace";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { projects, publications, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const accentForSignal: Record<SignalVariant, string> = {
  default: "text-accent",
  audio: "text-accent",
  ecg: "text-accent",
  vision: "text-accent2",
  web: "text-accent2",
};

function ProjectVisual({ project }: { project: Project }) {
  const accentClass = accentForSignal[project.signal];

  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-8">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {project.period}
        </span>
        <span
          className={cn(
            "rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider",
            accentClass,
            project.signal === "vision" || project.signal === "web"
              ? "border-accent2/30 bg-accent2/10"
              : "border-accent/30 bg-accent/10"
          )}
        >
          {project.signal === "audio" && "Audio Signal"}
          {project.signal === "ecg" && "Vitals Signal"}
          {project.signal === "vision" && "Visual Signal"}
          {project.signal === "web" && "Application Layer"}
        </span>
      </div>

      <div className={cn("relative -mx-2", accentClass)}>
        <SignalTrace variant={project.signal} className="h-24 md:h-28" />
      </div>

      {project.metrics && (
        <div className="relative grid grid-cols-3 gap-2 border-t border-border pt-6 sm:gap-4">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-2xl font-medium tracking-tight md:text-3xl">
                {m.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reverse = index % 2 === 1;
  const linkedPub = project.linkedPublication
    ? publications.find((p) => p.slug === project.linkedPublication)
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className={cn("lg:col-span-7", reverse && "lg:order-2")}>
        <ProjectVisual project={project} />
      </div>

      <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
        <h3 className="font-display text-2xl font-medium leading-snug tracking-tight md:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{project.tagline}</p>

        <ul className="mt-5 space-y-2.5">
          {project.description.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.links?.map((link) => (
            <Button key={link.href} asChild variant="secondary" size="sm">
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          ))}
          {linkedPub && (
            <Button asChild variant="ghost" size="sm">
              <a href="#research">
                <FileText className="h-3.5 w-3.5" />
                Published research
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent2/40"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {project.period}
        </span>
        <span className="rounded-full border border-accent2/30 bg-accent2/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-accent2">
          Application Layer
        </span>
      </div>
      <h3 className="mt-4 font-display text-xl font-medium tracking-tight">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Badge key={tech} variant="outline">
            {tech}
          </Badge>
        ))}
      </div>
      {project.links?.map((link) => (
        <Button key={link.href} asChild variant="ghost" size="sm" className="mt-4 -ml-2">
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Button>
      ))}
    </motion.div>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow={`Builds — ${projects.length} shipped projects`}
        title="Featured Projects"
        description="From recommendation systems to privacy-preserving healthcare ML and real-time computer vision — each project takes a noisy signal and turns it into something usable."
      />

      <div className="flex flex-col gap-20 md:gap-28">
        {featured.map((project, i) => (
          <FeaturedProject key={project.slug} project={project} index={i} />
        ))}
      </div>

      {others.length > 0 && (
        <>
          <Separator className="my-20" />
          <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Also built
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {others.map((project) => (
              <CompactProject key={project.slug} project={project} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
