"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SignalTrace } from "@/components/signal-trace";
import { personalInfo } from "@/data/portfolio";

function RoleCycler() {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % personalInfo.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.4em] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={personalInfo.roles[index]}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="block whitespace-nowrap text-accent"
        >
          {personalInfo.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100vh] flex-col justify-center overflow-hidden pt-24"
    >
      {/* Background grid */}
      <div className="bg-grid pointer-events-none absolute inset-0 gradient-fade-b opacity-60" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[420px] w-[420px] rounded-full bg-accent2/10 blur-[120px]" />

      <div className="container-px relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {personalInfo.location}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-accent" />
            </span>
            {personalInfo.availability}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="mt-8 max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-tight text-balance md:text-7xl"
        >
          {personalInfo.shortName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="mt-4 font-mono text-lg text-muted-foreground md:text-xl"
        >
          <RoleCycler />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-balance"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button asChild size="lg">
            <a href="#projects">
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#contact">Get in touch</a>
          </Button>
        </motion.div>
      </div>

      {/* Signal trace divider */}
      <div className="container-px relative mx-auto mt-20 w-full max-w-6xl text-accent/60">
        <SignalTrace variant="default" className="h-16" />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-float items-center justify-center rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-accent md:flex"
      >
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
