import React, { useRef, useEffect, useState } from "react";
import Typed from "typed.js";
import { LuArrowDown, LuGithub } from "react-icons/lu";
import HeroScene from "./HeroScene";
import Reveal from "./Reveal";
import scrollToProjectContent from "../scrollToProjectContent";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "edu", label: "Education" },
  { id: "resume", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Header = (props) => {
  const type = useRef(null);
  const navRef = useRef(null);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (!props.data) return undefined;
    const sections = navigation.map(({ id }) => document.getElementById(id)).filter(Boolean);
    let frame = null;

    const updateActiveSection = () => {
      frame = null;
      // Track the section near the top of the reading area, below the fixed nav.
      const navOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 84;
      const readingLine = Math.max(navOffset, window.innerHeight * 0.3);
      let current = sections[0]?.id || "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) current = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]?.id || current;
      }
      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [props.data]);

  useEffect(() => {
    if (props.data) {
      const description = props.data.description;
      const typed = new Typed(type.current, {
        strings: description,
        typeSpeed: 50,
        backSpeed: 50,
        loop: true
      });

      return () => {
        typed.destroy();
      };
    }
  }, [props.data]);

  useEffect(() => {
    if (!isNavOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsNavOpen(false);
      }
    };
    const closeOnOutsidePointer = (event) => {
      if (!navRef.current?.contains(event.target)) setIsNavOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [isNavOpen]);

  const handleNavigationClick = (event) => {
    setIsNavOpen(false);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.currentTarget.getAttribute("href") === "#portfolio" && window.location.hash === "#portfolio") {
      event.preventDefault();
      scrollToProjectContent();
    }
  };

  if (!props.data) return null;

  const project = props.data.project;
  const github = props.data.github;
  const name = props.data.name;

  return (
    <>
      {/* Keep fixed navigation outside the hero's perspective container. */}
      <nav id="nav-wrap" ref={navRef} className={isNavOpen ? "is-open" : ""}>
        <a className="nav-wordmark" href="#home" onClick={handleNavigationClick}>{name}</a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isNavOpen ? "Close navigation" : "Open navigation"}
          aria-controls="nav"
          aria-expanded={isNavOpen}
          onClick={() => setIsNavOpen((open) => !open)}
        >
          <span aria-hidden="true"></span>
        </button>

        <ul id="nav" className="nav">
          {navigation.map(({ id, label }) => (
            <li key={id} className={activeSection === id ? "current" : undefined}>
              <a
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={handleNavigationClick}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

    <header id="home">
      <div className="container hero-shell">
        <Reveal className="hero-copy">
          <p className="hero-kicker"><span className="hero-status-dot" aria-hidden="true" />Open to new projects</p>
          <h1>{name}</h1>
          <p className="hero-role" aria-label={props.data.description.join(", ")}>
            <span ref={type} aria-hidden="true" />
          </p>
          <p className="hero-summary">{props.data.summary}</p>
          <div className="hero-actions">
            <a href={project} className="button button-primary" onClick={handleNavigationClick}>
              View projects
            </a>
            <a href={github} target="_blank" rel="noreferrer" className="button button-secondary">
              <LuGithub aria-hidden="true" />GitHub
            </a>
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={120}>
          <HeroScene />
        </Reveal>
      </div>

      <a className="scrolldown" href="#about" aria-label="Scroll to About">
        <LuArrowDown aria-hidden="true" />
      </a>
    </header>
    </>
  );
};

export default Header;
