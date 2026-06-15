"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";

const contactLinks = [
  {
    label: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    label: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "LinkedIn — k-nava-sandesh-reddy",
    href: personalInfo.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub — Sandesh-Reddy",
    href: personalInfo.github,
    icon: Github,
  },
];

export function Contact() {
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <div className="rounded-3xl border border-border bg-surface p-8 md:p-14">
        <SectionHeading
          eyebrow="Contact — let's build something"
          title="Open to research internships, SDE & ML roles"
          description="Whether it's a research collaboration, an internship, or a question about one of the projects above — I'd love to hear from you."
          className="mb-10"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3.5 text-sm transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <link.icon className="h-4 w-4 text-accent" />
                  <span className="truncate">{link.label}</span>
                </a>
              ))}
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-dashed border-border px-4 py-3.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent2" />
                {personalInfo.location}
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
              />
              <input
                required
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="What would you like to talk about?"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            />
            <Button type="submit" size="lg" className="self-start">
              Send message
              <Send className="h-4 w-4" />
            </Button>
            <p className="text-xs text-muted-foreground">
              Opens your email client with this message pre-filled — nothing is sent automatically.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
