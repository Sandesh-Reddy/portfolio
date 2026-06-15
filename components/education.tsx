"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { education } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading eyebrow="Education — academic timeline" title="Education" />

      <div className="relative">
        <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:block" />

        <div className="flex flex-col gap-10">
          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              className="relative grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-8 md:pl-8"
            >
              <span className="absolute left-0 top-2 hidden h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent2 bg-background md:flex" />

              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {item.period}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-xl font-medium tracking-tight">{item.degree}</h3>
                <p className="mt-1 text-sm font-medium text-accent2">{item.institution}</p>
                <p className="mt-2 font-mono text-sm text-muted-foreground">{item.detail}</p>

                {item.coursework && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <Badge key={course} variant="outline">
                        {course}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
