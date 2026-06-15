"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Copy, GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { publications } from "@/data/portfolio";

function CitationCopyButton({ citation }: { citation: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — fail silently.
    }
  };

  return (
    <Button variant="secondary" size="sm" onClick={handleCopy}>
      {copied ? <Check className="h-3.5 w-3.5 text-accent2" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied citation" : "Copy citation"}
    </Button>
  );
}

export function Research() {
  const publishedCount = publications.filter((p) => p.status === "Published").length;

  return (
    <section id="research" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow={`Research — ${publishedCount} IEEE papers, ${
          publications.length - publishedCount
        } in progress`}
        title="Publications & Research"
        description="Applied research sits alongside my project work — turning experiments into peer-reviewed papers."
      />

      <div className="flex flex-col gap-6">
        {publications.map((pub, i) => (
          <motion.div
            key={pub.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: (i % 3) * 0.06 }}
            className="rounded-2xl border border-border bg-surface p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={pub.status === "Published" ? "accent" : "accent2"}>
                {pub.status === "Published" ? "Published" : "In Progress"}
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">{pub.date}</span>
            </div>

            <h3 className="mt-4 font-display text-xl font-medium leading-snug tracking-tight md:text-2xl">
              {pub.title}
            </h3>

            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <GraduationCap className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
              {pub.venue}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-foreground/85">{pub.description}</p>

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground/80">
              <span className="font-mono uppercase tracking-wider text-muted-foreground">
                Authors —{" "}
              </span>
              {pub.authors}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <CitationCopyButton citation={pub.citation} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
