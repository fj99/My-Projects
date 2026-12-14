import React, { Component } from "react";
import { tsParticles } from "tsparticles";

class Background extends Component {
  containerRef = React.createRef();

  componentDidMount() {
    // if (!this.props.data) return null;
    const background = this.props.data
      ? this.props.data.background_colors
      : ["#BD10E0", "#B8E986", "#50E3C2", "#FFD300", "#E86363"];

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (this.containerRef.current) {
      tsParticles.load("tsparticles", {
        fpsLimit: 60,
        particles: {
          number: {
            value: 80,
            density: {
              enable: true,
              area: 800,
            },
          },
          color: {
            value: background,
            // value: ["#BD10E0", "#B8E986", "#50E3C2", "#FFD300", "#E86363"],
          },
          shape: {
            type: "circle",
            stroke: {
              width: 0,
              color: '#b6b2b2',
            },
          },
          opacity: {
            value: 0.5211089197812949,
            random: false,
            animation: {
              enable: !reducedMotion,
              speed: 1,
              minimumValue: 0.1,
              sync: false,
            },
          },
          size: {
            value: 10.017060304327615,
            random: true,
            animation: {
              enable: !reducedMotion,
              speed: 12.181158184520175,
              minimumValue: 0.1,
              sync: false,
            },
          },
          lineLinked: {
            enable: false,
            distance: 150,
            color: "#c8c8c8",
            opacity: 0.4,
            width: 1,
          },
          move: {
            enable: !reducedMotion,
            speed: 1,
            direction: "none",
            random: false,
            straight: false,
            outMode: "bounce",
            bounce: false,
            attract: {
              enable: false,
              rotateX: 600,
              rotateY: 1200,
            },
          },
        },
        interactivity: {
          detectOn: "canvas",
          events: {
            onHover: {
              enable: true,
              mode: "connect",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
            resize: true,
          },
          modes: {
            grab: {
              distance: 800,
              lineLinked: {
                opacity: 1,
              },
            },
            bubble: {
              distance: 400,
              size: 40,
              duration: 2,
              opacity: 8,
              speed: 3,
            },
            connect: {},
            repulse: {
              distance: 200,
              duration: 0.4,
            },
            push: {
              particles_nb: 4,
            },
            remove: {
              particles_nb: 2,
            },
          },
        },
        // A full-screen canvas at 3x DPR is the costliest thing on phones; the soft dots don't need it.
        detectRetina: finePointer,
      }).then((container) => {
        if (this.isUnmounted) container?.destroy();
        else this.particles = container;
      });
    }
  }

  componentWillUnmount() {
    this.isUnmounted = true;
    this.particles?.destroy();
  }


  render() {
    return (
      <>
        <div className="custm-bg" id="tsparticles" ref={this.containerRef} />
      </>
    );
  }
}

export default Background;
