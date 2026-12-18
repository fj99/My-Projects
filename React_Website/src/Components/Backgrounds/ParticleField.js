import React, { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const DEFAULT_COLORS = ["#38bdf8", "#67e8f9", "#818cf8", "#cbd5e1"];

const initEngine = (engine) => loadSlim(engine);

export default function ParticleField({ colors, compact = false, still = false }) {
  const options = useMemo(() => ({
    fullScreen: { enable: false },
    fpsLimit: compact ? 30 : 60,
    // Only fine-pointer screens render at full DPR; small dots don't need 2-3x canvases on touch devices.
    detectRetina: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    particles: {
      number: {
        value: compact ? 36 : 70,
        density: { enable: true, width: 1000, height: 1000 },
      },
      paint: {
        fill: { enable: true, color: { value: colors?.length ? colors : DEFAULT_COLORS } },
      },
      shape: { type: "circle" },
      opacity: {
        value: { min: 0.35, max: 0.8 },
        animation: { enable: !still, speed: 0.6, sync: false },
      },
      size: { value: { min: 1, max: 3 } },
      links: {
        enable: true,
        distance: 150,
        color: "#38bdf8",
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: !still,
        speed: 0.6,
        direction: "none",
        outModes: { default: "out" },
      },
    },
    interactivity: {
      events: {
        onHover: { enable: !compact, mode: "grab" },
      },
      modes: {
        grab: { distance: 180, links: { opacity: 0.5 } },
      },
    },
  }), [colors, compact, still]);

  return (
    <ParticlesProvider init={initEngine}>
      <Particles id="tsparticles" className="custm-bg" options={options} />
    </ParticlesProvider>
  );
}
