import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import IntroSequence from "@/components/IntroSequence";

export default function Home() {
  return (
    <IntroSequence>
      <main className="min-h-screen bg-ai-gradient text-ai-text selection:bg-ai-primary/30 selection:text-white">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </IntroSequence>
  );
}
