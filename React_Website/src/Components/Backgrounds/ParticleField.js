import React, { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const DEFAULT_COLORS = ["#74b9f0", "#a3a9b8"];

const initEngine = (engine) => loadSlim(engine);

export default function ParticleField({ colors }) {
  const options = useMemo(() => ({
    fullScreen: { enable: false },
    fpsLimit: 60,
    // Tablets keep particles, but a full-screen canvas at 2-3x DPR isn't worth it for small dots.
    detectRetina: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    particles: {
      number: {
        value: 46,
        density: { enable: true, width: 1000, height: 1000 },
      },
      paint: {
        fill: { enable: true, color: { value: colors?.length ? colors : DEFAULT_COLORS } },
      },
      shape: { type: "circle" },
      opacity: { value: { min: 0.18, max: 0.4 } },
      size: { value: { min: 1, max: 2.5 } },
      links: {
        enable: true,
        distance: 150,
        color: "#a3a9b8",
        opacity: 0.08,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.25,
        direction: "none",
        outModes: { default: "out" },
      },
    },
  }), [colors]);

  return (
    <ParticlesProvider init={initEngine}>
      <Particles id="tsparticles" className="particle-field" options={options} />
    </ParticlesProvider>
  );
}
