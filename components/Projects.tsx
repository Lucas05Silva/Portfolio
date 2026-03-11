"use client";

import { motion } from "motion/react";
import { Github, ExternalLink, FolderGit2 } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Automation System",
    description:
      "An intelligent workflow engine that processes incoming customer inquiries, categorizes them using LLMs, and triggers automated responses or escalations based on sentiment and urgency.",
    tags: ["n8n", "OpenAI", "Python", "Webhooks"],
    github: "#",
  },
  {
    id: 2,
    title: "AI Analytics Dashboard",
    description:
      "A real-time monitoring dashboard that aggregates data from multiple sources, using machine learning models to predict trends and detect anomalies in system performance.",
    tags: ["React", "Next.js", "Tailwind", "D3.js"],
    github: "#",
  },
  {
    id: 3,
    title: "Workflow Automation Engine",
    description:
      "A custom-built orchestration layer that connects disparate legacy systems, enabling seamless data transfer and automated reporting without manual intervention.",
    tags: ["Node.js", "TypeScript", "REST APIs", "Docker"],
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-rhythm section-dark py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-ai-primary to-ai-secondary rounded-full" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 flex flex-col h-full glow-hover group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-xl bg-ai-primary/10 text-ai-secondary group-hover:bg-ai-primary/20 transition-colors">
                  <FolderGit2 className="w-8 h-8" />
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="text-ai-text-muted hover:text-ai-text transition-colors"
                    aria-label="GitHub Repository"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-ai-text-muted hover:text-ai-secondary transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-bold text-ai-text mb-3 group-hover:text-ai-secondary transition-colors">
                {project.title}
              </h3>

              <p className="text-ai-text-muted text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-ai-border/50">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-ai-primary bg-ai-primary/5 px-2 py-1 rounded-md border border-ai-primary/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
