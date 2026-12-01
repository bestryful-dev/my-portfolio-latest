import { useReducedMotion } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import Particles from "./ui/Particles";

export default function BackgroundStage() {
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#F4F3EF] transition-colors duration-300 dark:bg-[#070709]"
    >
      <div className="absolute -top-48 start-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[140px] dark:bg-[#3B82F6]/14" />

      <Particles
        particleCount={140}
        particleSpread={10}
        speed={0.07}
        particleColors={["#F4F4F6", "#3B82F6", "#60A5FA"]}
        particleBaseSize={80}
        moveParticlesOnHover
        particleHoverFactor={0.9}
        hoverEffect="parallax"
        glow={0.35}
        twinkle={0.35}
        clickBurst={false}
        lightMode={theme === "light"}
        opacity={theme === "dark" ? 0.75 : 0.45}
        paused={Boolean(reduceMotion)}
        className="h-full w-full"
      />
    </div>
  );
}// src/components/BackgroundStage.jsx
