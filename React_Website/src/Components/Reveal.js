import React, { useEffect, useRef, useState } from "react";

const EASING = "cubic-bezier(0.5, 0, 0, 1)";

function offset({ left, right, top, bottom, distance = "100%" }) {
  if (left) return `translate3d(-${distance}, 0, 0)`;
  if (right) return `translate3d(${distance}, 0, 0)`;
  if (top) return `translate3d(0, -${distance}, 0)`;
  if (bottom) return `translate3d(0, ${distance}, 0)`;
  return "none";
}

function Reveal({ fade, duration = 1000, delay = 0, children, ...direction }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() =>
    typeof IntersectionObserver === "undefined"
    || window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (visible) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  const style = visible
    ? { opacity: 1, transform: "none" }
    : { opacity: fade ? 0 : 1, transform: offset(direction) };

  // Observe an untransformed wrapper: a 100% slide can start fully off-screen and never intersect itself.
  return (
    <div ref={ref}>
      <div
        className="react-reveal"
        style={{
          ...style,
          transition: `opacity ${duration}ms ${EASING} ${delay}ms, transform ${duration}ms ${EASING} ${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function Fade(props) {
  return <Reveal fade {...props} />;
}

export function Slide(props) {
  return <Reveal {...props} />;
}

export default Fade;
