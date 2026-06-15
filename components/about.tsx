"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { Separator } from "@/components/ui/separator";
import { personalInfo, stats, languages } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow="Profile — B.Tech CSE, Class of 2027"
        title="About"
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="text-lg leading-relaxed text-foreground/90 text-balance md:text-xl">
            {personalInfo.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {languages.map((lang) => (
              <span
                key={lang.name}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground"
              >
                {lang.name} <span className="text-accent2">· {lang.level}</span>
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Readout
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <div className="flex items-baseline gap-1 font-display text-3xl font-medium tracking-tight md:text-4xl">
                    {stat.value}
                    <span className="text-base text-accent">{stat.suffix}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground/70">
                    {stat.note}
                  </p>
                  {i < stats.length - 2 && (
                    <Separator className="mt-5 hidden lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
