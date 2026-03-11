"use client";

import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    id: 1,
    company: "AI Solutions Inc.",
    role: "AI Automation Engineer",
    period: "2024 - Present",
    description:
      "Designing and implementing LLM-powered automation workflows. Architecting intelligent agents for data processing and customer interaction using n8n and custom Python microservices.",
  },
  {
    id: 2,
    company: "TechFlow Systems",
    role: "Systems Developer",
    period: "2022 - 2024",
    description:
      "Developed scalable backend systems and integrated third-party APIs. Led the migration of legacy monolithic applications to modern, event-driven microservices architecture.",
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-rhythm section-dark py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-ai-primary to-ai-secondary rounded-full" />
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-xl p-6 md:p-8 glow-hover group relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-ai-primary to-ai-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-ai-text group-hover:text-ai-secondary transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-ai-primary mt-1">
                    <Briefcase className="w-4 h-4" />
                    <span className="font-medium">{exp.company}</span>
                  </div>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-ai-bg-secondary border border-ai-border text-sm text-ai-text-muted font-mono">
                  {exp.period}
                </div>
              </div>

              <p className="text-ai-text-muted leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
