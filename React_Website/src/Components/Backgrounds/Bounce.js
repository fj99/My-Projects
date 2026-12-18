import React, { Suspense, lazy, useEffect, useState } from "react";

const ParticleField = lazy(() => import("./ParticleField"));

// Phones get a lighter field instead of none; reduced motion gets a still one.
const COMPACT_QUERY = "(pointer: coarse) and (max-width: 767px), (pointer: coarse) and (max-height: 500px)";
const STILL_QUERY = "(prefers-reduced-motion: reduce)";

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
  const compact = useMediaQuery(COMPACT_QUERY);
  const still = useMediaQuery(STILL_QUERY);

  // Wait for resumeData so its colors apply on the first load instead of forcing a reload.
  if (!data) return null;

  return (
    <Suspense fallback={null}>
      <ParticleField colors={data.background_colors} compact={compact} still={still} />
    </Suspense>
  );
}
