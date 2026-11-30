import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import BackgroundStage from "./components/BackgroundStage";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import ProjectModal from "./components/ProjectModal";
import TechModal from "./components/TechModal";
import Hero from "./sections/Hero";
import Works from "./sections/Works";
import Capabilities from "./sections/Capabilities";
import ScrollShowcase from "./sections/ScrollShowcase";
import TechStack from "./sections/TechStack";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const lenisRef = useRef(null);

  const isModalOpen = Boolean(selectedProject || selectedSkill);

  // Initialize Lenis smooth scroll on desktop (native touch scroll kept on mobile)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background scroll while a modal is open
  useEffect(() => {
    if (isModalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflowY = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflowY = "";
    }

    return () => {
      document.body.style.overflowY = "";
    };
  }, [isModalOpen]);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Preloader />

        <div className="relative min-h-[100svh] text-[#111215] transition-colors duration-300 selection:bg-[#3B82F6] selection:text-white [overflow-x:clip] dark:text-[#F4F4F6]">
          {/* Deferred scrolling background slot */}
          <BackgroundStage />

          <Navbar />

          <main className="relative z-10">
            <Hero />
            <Works onSelectProject={setSelectedProject} />
            <Capabilities onSelectProject={setSelectedProject} />
            <ScrollShowcase />
            <TechStack onSelectSkill={setSelectedSkill} />
            <About />
          </main>

          <div className="relative z-10">
            <Contact />
          </div>

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
          <TechModal
            skill={selectedSkill}
            onClose={() => setSelectedSkill(null)}
            onSelectProject={setSelectedProject}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}