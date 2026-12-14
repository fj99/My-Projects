import React, { useEffect, useRef } from "react";

const cubeFaces = ["UI", "API", "DATA", "AI", "CLOUD", "DEV"];

const INITIAL_ORIENTATION = "rotateX(-18deg) rotateY(35deg)";
// Angular velocities are in degrees per second around the screen's X and Y axes.
const IDLE_VELOCITY = { x: 14, y: 22 };
const STILL = { x: 0, y: 0 };
const DRAG_DEGREES_PER_PIXEL = 0.45;
const MAX_FLING_SPEED = 900;
const SETTLE_RATE = 1.8;
// A release this long after the last movement is a "hold then let go", not a fling.
const FLING_WINDOW_MS = 90;

export default function HeroScene() {
  const sceneRef = useRef(null);
  const cubeRef = useRef(null);
  const grabRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const cube = cubeRef.current;
    const grab = grabRef.current;
    if (!scene || !cube || !grab || typeof DOMMatrix === "undefined") return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const idleVelocity = () => (reducedMotion.matches ? STILL : IDLE_VELOCITY);

    let orientation = new DOMMatrix(INITIAL_ORIENTATION);
    let velocity = { ...idleVelocity() };
    let drag = null;
    let frame = null;
    let lastTime = null;
    let isVisible = true;

    const render = () => {
      cube.style.transform = orientation.toString();
    };

    // Rotations are applied in screen space so a horizontal drag always spins
    // the cube left/right no matter how it is currently oriented.
    const rotate = (degX, degY) => {
      const angle = Math.hypot(degX, degY);
      if (angle < 1e-4) return;
      orientation = new DOMMatrix()
        .rotateAxisAngle(degX / angle, degY / angle, 0, angle)
        .multiply(orientation);
    };

    const isSpinning = () => Math.abs(velocity.x) + Math.abs(velocity.y) > 0.01;
    const shouldAnimate = () => isVisible && !drag && (isSpinning() || idleVelocity() !== STILL);

    const tick = (time) => {
      frame = null;
      const dt = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const target = idleVelocity();
      const ease = 1 - Math.exp(-SETTLE_RATE * dt);
      velocity.x += (target.x - velocity.x) * ease;
      velocity.y += (target.y - velocity.y) * ease;
      rotate(velocity.x * dt, velocity.y * dt);
      render();

      if (shouldAnimate()) frame = window.requestAnimationFrame(tick);
      else lastTime = null;
    };

    const start = () => {
      if (frame === null && shouldAnimate()) {
        lastTime = null;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
    };

    const tilt = (event) => {
      const bounds = scene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      scene.style.setProperty("--scene-x", `${x * 18}deg`);
      scene.style.setProperty("--scene-y", `${y * -14}deg`);
      scene.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
      scene.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
    };

    const resetTilt = () => {
      scene.style.setProperty("--scene-x", "0deg");
      scene.style.setProperty("--scene-y", "0deg");
    };

    const onPointerDown = (event) => {
      if (drag || !event.isPrimary || event.button !== 0) return;
      // Touch and pen only grab from the cube itself so the rest of the hero still scrolls.
      if (event.pointerType !== "mouse" && !grab.contains(event.target)) return;

      event.preventDefault();
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, vx: 0, vy: 0 };
      stop();
      scene.setPointerCapture(event.pointerId);
      scene.classList.add("is-dragging");
    };

    const onPointerMove = (event) => {
      if (drag && event.pointerId === drag.id) {
        const degX = -(event.clientY - drag.y) * DRAG_DEGREES_PER_PIXEL;
        const degY = (event.clientX - drag.x) * DRAG_DEGREES_PER_PIXEL;
        const dt = Math.max((event.timeStamp - drag.time) / 1000, 0.001);
        const blend = 1 - Math.exp(-dt / 0.05);
        drag.vx += (degX / dt - drag.vx) * blend;
        drag.vy += (degY / dt - drag.vy) * blend;
        drag.x = event.clientX;
        drag.y = event.clientY;
        drag.time = event.timeStamp;
        rotate(degX, degY);
        render();
        scene.classList.add("has-dragged");
      } else if (!drag && event.pointerType === "mouse") {
        tilt(event);
      }
    };

    const endDrag = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const released = drag;
      drag = null;
      scene.classList.remove("is-dragging");
      if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);

      const isFling = event.type === "pointerup" && event.timeStamp - released.time < FLING_WINDOW_MS;
      const speed = Math.hypot(released.vx, released.vy);
      const scale = speed > MAX_FLING_SPEED ? MAX_FLING_SPEED / speed : 1;
      velocity = isFling ? { x: released.vx * scale, y: released.vy * scale } : { ...STILL };
      start();
    };

    const onPointerLeave = (event) => {
      if (!drag && event.pointerType === "mouse") resetTilt();
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      scene.classList.toggle("is-offscreen", !isVisible);
      if (isVisible) start();
      else stop();
    });

    render();
    start();
    visibilityObserver.observe(scene);
    scene.addEventListener("pointerdown", onPointerDown);
    scene.addEventListener("pointermove", onPointerMove);
    scene.addEventListener("pointerup", endDrag);
    scene.addEventListener("pointercancel", endDrag);
    scene.addEventListener("lostpointercapture", endDrag);
    scene.addEventListener("pointerleave", onPointerLeave);
    reducedMotion.addEventListener?.("change", start);

    return () => {
      stop();
      visibilityObserver.disconnect();
      scene.removeEventListener("pointerdown", onPointerDown);
      scene.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerup", endDrag);
      scene.removeEventListener("pointercancel", endDrag);
      scene.removeEventListener("lostpointercapture", endDrag);
      scene.removeEventListener("pointerleave", onPointerLeave);
      reducedMotion.removeEventListener?.("change", start);
    };
  }, []);

  return (
    <div className="hero-scene" ref={sceneRef} aria-hidden="true">
      <div className="scene-glow" />
      <div className="scene-stage">
        <div className="orbit orbit-one"><span /></div>
        <div className="orbit orbit-two"><span /></div>
        <div className="orbit orbit-three"><span /></div>

        <div className="core-halo" />
        <div className="tech-cube" ref={cubeRef}>
          {cubeFaces.map((face, index) => (
            <div key={face} className={`cube-face cube-face-${index + 1}`}>
              <span>{face}</span>
            </div>
          ))}
        </div>

        <div className="scene-panel scene-panel-code">
          <span className="panel-label">system.build()</span>
          <i /><i /><i />
        </div>
        <div className="scene-panel scene-panel-status">
          <span className="status-dot" />
          <span>Systems online</span>
        </div>
        <div className="scene-panel scene-panel-code scene-panel-sync">
          <span className="panel-label">data.sync()</span>
          <i /><i /><i />
        </div>

        <div className="scene-floor">
          <div className="floor-ring" />
        </div>
      </div>
      <div className="cube-grab-zone" ref={grabRef} />
      <p className="scene-hint"><span /> Drag the cube</p>
    </div>
  );
}
