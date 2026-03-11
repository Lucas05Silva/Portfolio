"use client";

import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import Particles from "./Particles";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent">
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(180deg,#020617_0%,#071122_45%,#020617_100%)]" />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_24%_30%,rgba(56,189,248,0.14),transparent_36%),radial-gradient(circle_at_80%_72%,rgba(59,130,246,0.12),transparent_40%)]" />

      <div className="absolute inset-0 z-[2] opacity-30 pointer-events-none">
        <Particles />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-24 min-h-screen flex items-center">
        <div className="max-w-4xl text-left">
          <motion.h1
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.03]"
          >
            <span className="block text-ai-text">AI Builder</span>
            <span className="block mt-2 md:mt-3 text-gradient-blue">Automation Engineer</span>
            <span className="block mt-2 md:mt-3 text-ai-text/90">Systems Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-lg md:text-xl text-ai-text-muted max-w-2xl font-light leading-relaxed"
          >
            I design intelligent systems, build AI-powered solutions and create
            automation workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#projects"
              className="group relative px-8 py-4 btn-primary text-white rounded-full font-medium overflow-hidden flex items-center justify-center gap-2"
            >
              <span className="relative z-10">View Projects</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="group px-8 py-4 glass-card rounded-full font-medium transition-all hover:bg-ai-card hover:border-ai-primary/45 hover:shadow-[0_0_24px_rgba(56,189,248,0.2)] flex items-center justify-center gap-2 text-ai-text"
            >
              <Mail className="w-4 h-4 text-ai-text-muted group-hover:text-ai-primary transition-colors" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}