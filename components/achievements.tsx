"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Award, Globe2, Languages as LanguagesIcon, Trophy } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { achievements } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const iconForTag: Record<string, React.ComponentType<{ className?: string }>> = {
  "World Record": Globe2,
  Sports: Trophy,
  Academics: Award,
  Language: LanguagesIcon,
};

export function Achievements() {
  return (
    <section id="achievements" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow="Recognition — record holder & award winner"
        title="Achievements"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {achievements.map((item, i) => {
          const Icon = iconForTag[item.tag] ?? Award;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: (i % 3) * 0.08 }}
              className={cn(
                "rounded-2xl border p-6 md:p-7",
                item.highlight
                  ? "md:col-span-3 border-accent/30 bg-gradient-to-br from-accent/10 via-surface to-surface"
                  : "border-border bg-surface"
              )}
            >
              <div className="flex items-center justify-between">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full",
                    item.highlight ? "bg-accent/15 text-accent" : "bg-background text-accent2"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <Badge variant={item.highlight ? "accent" : "default"}>{item.tag}</Badge>
              </div>

              <h3
                className={cn(
                  "mt-5 font-display font-medium tracking-tight",
                  item.highlight ? "text-2xl md:text-3xl" : "text-lg"
                )}
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  "mt-2 leading-relaxed text-muted-foreground",
                  item.highlight ? "max-w-2xl text-base md:text-lg" : "text-sm"
                )}
              >
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
