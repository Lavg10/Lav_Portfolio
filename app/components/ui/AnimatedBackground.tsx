"use client";

import { useCallback } from "react";
import { ParticlesProvider, type ParticlesPluginRegistrar } from "@tsparticles/react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function AnimatedBackground() {
  const particlesInit: ParticlesPluginRegistrar = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <ParticlesProvider init={particlesInit}>
        <Particles
          id="tsparticles"
          className="h-full w-full"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: "#60a5fa" },
              links: {
                color: "#60a5fa",
                distance: 150,
                enable: true,
                opacity: 0.2,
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
                value: 0.4,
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
