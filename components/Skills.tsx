"use client";

import { motion } from "motion/react";
import {
  Brain,
  Code,
  Database,
  FileJson,
  Globe,
  Layers,
  MessageSquare,
  Settings,
  Terminal,
  Zap,
} from "lucide-react";

const skills = [
  { name: "Artificial Intelligence", icon: Brain, color: "text-ai-secondary" },
  { name: "Prompt Engineering", icon: MessageSquare, color: "text-ai-primary" },
  { name: "Automation", icon: Zap, color: "text-ai-highlight" },
  { name: "LLM Applications", icon: Layers, color: "text-purple-400" },
  { name: "n8n", icon: Settings, color: "text-orange-500" },
  { name: "JavaScript", icon: FileJson, color: "text-yellow-400" },
  { name: "HTML", icon: Globe, color: "text-orange-400" },
  { name: "CSS", icon: Code, color: "text-blue-400" },
  { name: "API Integration", icon: Database, color: "text-green-400" },
  { name: "System Architecture", icon: Terminal, color: "text-gray-300" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-rhythm section-light py-24 relative z-10 overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-ai-primary to-ai-secondary rounded-full" />
        </motion.div>

        {/* Infinite Carousel Container */}
        <div className="relative w-full overflow-hidden flex items-center py-10">
          {/* Fading edges */}
          <div className="section-edge-fade-left absolute left-0 top-0 bottom-0 w-24 z-10" />
          <div className="section-edge-fade-right absolute right-0 top-0 bottom-0 w-24 z-10" />

          {/* Scrolling Track */}
          <motion.div
            className="flex gap-6 whitespace-nowrap"
            animate={{ x: [0, -1035] }} // Adjust based on content width
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 20,
            }}
          >
            {/* Double the items for seamless looping */}
            {[...skills, ...skills].map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="glass-card rounded-xl p-6 flex items-center gap-4 min-w-[250px] glow-hover group cursor-default"
                >
                  <div
                    className={`p-3 rounded-lg bg-ai-bg-secondary border border-ai-border group-hover:border-ai-primary/50 transition-colors ${skill.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-ai-text-muted group-hover:text-ai-text transition-colors">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
