import React from "react";
import Reveal from "./Reveal";

export default function Education({ data }) {
  if (!data) return null;

  return (
    <section id="edu">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <ul className="education-grid">
          {data.education.map((education, index) => (
            <Reveal as="li" key={education.school} className="card education-card" delay={index * 50}>
              <div className="edu-logo">
                <img src={education.image} alt={`${education.school} logo`} loading="lazy" />
              </div>
              <h3>{education.school}</h3>
              <p className="education-degree">{education.degree}</p>
              <p className="education-note">{education.comment}</p>
              {education.description && <p className="education-note">{education.description}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
