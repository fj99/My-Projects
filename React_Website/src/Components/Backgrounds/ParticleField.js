import React, { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const DEFAULT_COLORS = ["#BD10E0", "#B8E986", "#50E3C2", "#FFD300", "#E86363"];

const initEngine = (engine) => loadSlim(engine);

export default function ParticleField({ colors }) {
  const options = useMemo(() => ({
    fullScreen: { enable: false },
    fpsLimit: 60,
    // Tablets keep particles, but a full-screen canvas at 2-3x DPR isn't worth it for soft dots.
    detectRetina: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    particles: {
      number: {
        value: 80,
        density: { enable: true, width: 800, height: 800 },
      },
      paint: {
        fill: { enable: true, color: { value: colors?.length ? colors : DEFAULT_COLORS } },
      },
      shape: { type: "circle" },
      opacity: {
        value: { min: 0.1, max: 0.52 },
        animation: { enable: true, speed: 1, sync: false },
      },
      size: {
        value: { min: 0.1, max: 10 },
        animation: { enable: true, speed: 12, sync: false },
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        random: false,
        straight: false,
        outModes: { default: "bounce" },
      },
    },
  }), [colors]);

  return (
    <ParticlesProvider init={initEngine}>
      <Particles id="tsparticles" className="custm-bg" options={options} />
    </ParticlesProvider>
  );
}
