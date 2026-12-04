import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import Particles from "./ui/Particles";

export default function BackgroundStage() {
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#F4F3EF] transition-colors duration-300 dark:bg-[#070709]"
    >
      <div className="absolute -top-48 start-1/2 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[110px] sm:h-[520px] sm:w-[720px] sm:blur-[140px] dark:bg-[#3B82F6]/14" />

      <Particles
        particleCount={isMobile ? 42 : 140}
        particleSpread={10}
        speed={isMobile ? 0.05 : 0.07}
        particleColors={["#F4F4F6", "#3B82F6", "#60A5FA"]}
        particleBaseSize={isMobile ? 65 : 80}
        pixelRatio={isMobile ? 1 : undefined}
        moveParticlesOnHover={!isMobile}
        particleHoverFactor={isMobile ? 0 : 0.9}
        hoverEffect="parallax"
        glow={isMobile ? 0 : 0.35}
        twinkle={isMobile ? 0 : 0.35}
        clickBurst={false}
        lightMode={theme === "light"}
        opacity={theme === "dark" ? 0.75 : 0.45}
        paused={Boolean(reduceMotion)}
        className="h-full w-full"
      />
    </div>
  );
}// src/components/BackgroundStage.jsx
