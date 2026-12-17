import React from "react";
import Reveal from "./Reveal";

const ROW_COUNT = 2;

export default function Skills({ data }) {
  if (!data) return null;

  const rows = Array.from({ length: ROW_COUNT }, (_, row) =>
    data.skills.filter((_, index) => index % ROW_COUNT === row)
  );

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">{data.skills_title}</h2>
        <p className="section-intro">Languages, frameworks and platforms I use at work</p>
      </div>
      <Reveal className="skills-marquee">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`marquee-row${rowIndex % 2 === 1 ? " marquee-row-reverse" : ""}`}
            style={{ "--duration": `${48 + rowIndex * 8}s` }}
          >
            {[0, 1, 2].map((copy) => (
              <ul key={copy} className="marquee-content" aria-hidden={copy > 0 || undefined}>
                {row.map((skill) => (
                  <li key={skill.name} className="skill-tile" title={skill.description}>
                    <img
                      src={skill.link}
                      alt=""
                      className="skill-image"
                      loading="lazy"
                      onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
