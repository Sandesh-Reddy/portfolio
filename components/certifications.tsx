"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/data/portfolio";

const categories = ["Cloud", "AI & Data", "Industry Simulation"] as const;

export function Certifications() {
  return (
    <section id="certifications" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow={`Certifications — ${certifications.length} credentials`}
        title="Certifications"
        description="Self-directed learning across cloud platforms, applied AI and industry simulations from AWS, Microsoft, Salesforce, IBM and Deloitte."
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {categories.map((category, ci) => {
          const items = certifications.filter((c) => c.category === category);
          if (items.length === 0) return null;
          return (
            <div key={category}>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {category}
              </h3>
              <div className="flex flex-col gap-3">
                {items.map((cert, i) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: (ci * 0.1) + i * 0.05 }}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-medium leading-snug text-foreground">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{cert.issuer}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
