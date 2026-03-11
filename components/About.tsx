"use client";

import { motion } from "motion/react";
import { Cpu, Network, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-rhythm section-light py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-ai-primary to-ai-secondary rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-2xl p-8 md:p-12 glow-hover relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-ai-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-ai-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

          <div className="relative z-10 grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-6 text-ai-text-muted text-lg leading-relaxed">
              <p>
                I am an engineer dedicated to bridging the gap between complex
                AI models and practical, automated business solutions. My focus
                lies at the intersection of{" "}
                <strong className="text-ai-text font-medium">
                  Artificial Intelligence
                </strong>
                ,{" "}
                <strong className="text-ai-text font-medium">
                  Systems Analysis
                </strong>
                , and{" "}
                <strong className="text-ai-text font-medium">
                  Workflow Automation
                </strong>
                .
              </p>
              <p>
                With deep expertise in Prompt Engineering and LLM application
                development, I design intelligent systems that don&apos;t just
                process data, but understand context and execute complex
                reasoning tasks autonomously.
              </p>
              <p>
                My approach combines rigorous software engineering principles
                with cutting-edge AI capabilities to build scalable, resilient,
                and highly efficient automated workflows.
              </p>
            </div>

            <div className="space-y-6 flex flex-col justify-center">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-ai-bg-secondary border border-ai-border text-ai-secondary">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-ai-text mb-1">
                    AI Integration
                  </h3>
                  <p className="text-sm text-ai-text-muted">
                    Embedding intelligence into existing systems.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-ai-bg-secondary border border-ai-border text-ai-primary">
                  <Network className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-ai-text mb-1">
                    System Architecture
                  </h3>
                  <p className="text-sm text-ai-text-muted">
                    Designing scalable and robust tech stacks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-ai-bg-secondary border border-ai-border text-ai-highlight">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-ai-text mb-1">
                    Workflow Automation
                  </h3>
                  <p className="text-sm text-ai-text-muted">
                    Streamlining operations with intelligent agents.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
