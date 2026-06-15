"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { leadership } from "@/data/portfolio";

export function Leadership() {
  return (
    <section id="leadership" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <SectionHeading
        eyebrow={`Involvement — ${leadership.length} roles on campus`}
        title="Leadership & Involvement"
        description="Outside the lab, I've helped run the events and forums that make a CS campus feel like a community."
      />

      <div className="relative">
        <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:block" />

        <div className="flex flex-col gap-10">
          {leadership.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              className="relative grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-8 md:pl-8"
            >
              <span className="absolute left-0 top-2 hidden h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-background md:flex" />

              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {item.period}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{item.org}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
