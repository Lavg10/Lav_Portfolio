"use client";

import { useCallback } from "react";
import { ParticlesProvider, type ParticlesPluginRegistrar } from "@tsparticles/react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "./ThemeProvider";

export default function AnimatedBackground() {
  const { theme } = useTheme();

  const particlesInit: ParticlesPluginRegistrar = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const color = theme === "dark" ? "#60a5fa" : "#2563eb";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <ParticlesProvider init={particlesInit}>
        <Particles
          id="tsparticles"
          className="h-full w-full"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: color },
              links: {
                color: color,
                distance: 150,
                enable: true,
                opacity: theme === "dark" ? 0.15 : 0.3,
                width: 1,
              },
              move: {
                enable: true,
                speed: 0.6,
                direction: "none",
                outModes: { default: "out" },
              },
              number: {
                value: 60,
              },
              opacity: {
                value: theme === "dark" ? 0.3 : 0.5,
              },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />
      </ParticlesProvider>
    </div>
  );
}
