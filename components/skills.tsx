"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow="Stack — 6 categories, 30+ tools"
        title="Skills"
        description="A toolkit shaped by coursework, research and shipped projects — from training models to serving them."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: (i % 3) * 0.08 }}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
          >
            <h3 className="font-display text-lg font-medium tracking-tight">{group.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{group.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
