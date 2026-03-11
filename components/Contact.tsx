"use client";

import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-rhythm section-light py-32 relative z-10 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-ai-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-12 md:p-20 border-ai-primary/20 shadow-[0_0_50px_rgba(59,130,246,0.1)]"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Let&apos;s Connect
          </h2>
          <p className="text-ai-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
            I&apos;m currently open for new opportunities. Whether you have a
            question about AI automation or just want to say hi, I&apos;ll try
            my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a
              href="mailto:hello@example.com"
              className="group relative px-8 py-4 bg-ai-primary text-white rounded-full font-medium overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-ai-highlight to-ai-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Mail className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Email Me</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 glass-card rounded-full font-medium transition-all hover:bg-ai-card hover:border-ai-primary/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] flex items-center justify-center gap-3 w-full sm:w-auto text-ai-text"
            >
              <Linkedin className="w-5 h-5 text-ai-primary group-hover:text-ai-secondary transition-colors" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 text-ai-text-muted group-hover:text-ai-text transition-colors" />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 glass-card rounded-full font-medium transition-all hover:bg-ai-card hover:border-ai-primary/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] flex items-center justify-center gap-3 w-full sm:w-auto text-ai-text"
            >
              <Github className="w-5 h-5 text-ai-text-muted group-hover:text-ai-text transition-colors" />
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-ai-text-muted group-hover:text-ai-text transition-colors" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 text-ai-text-muted text-sm font-mono opacity-70"
        >
          <p>Designed and built with precision.</p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} AI Developer Portfolio.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
