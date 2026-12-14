import React, { Suspense, lazy, useEffect, useState } from "react";

const ParticleField = lazy(() => import("./ParticleField"));

// Phones (portrait or landscape) skip the animated canvas entirely, as does reduced motion.
const PARTICLES_OFF_QUERY = [
  "(prefers-reduced-motion: reduce)",
  "(pointer: coarse) and (max-width: 767px)",
  "(pointer: coarse) and (max-height: 500px)",
].join(", ");

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, [query]);

  return matches;
}

export default function Background({ data }) {
  const particlesOff = useMediaQuery(PARTICLES_OFF_QUERY);

  // Wait for resumeData so its colors apply on the first load instead of forcing a reload.
  if (particlesOff || !data) return null;

  return (
    <Suspense fallback={null}>
      <ParticleField colors={data.background_colors} />
    </Suspense>
  );
}
