import React from "react";
import Reveal from "./Reveal";

export default function Resume({ data }) {
  if (!data) return null;

  return (
    <section id="resume">
      <div className="container">
        <h2 className="section-title">{data.work_title}</h2>
        <ol className="experience-list">
          {data.work.map((work) => (
            <Reveal as="li" key={`${work.company}-${work.title}-${work.years}`} className="experience-item">
              <p className="experience-dates">{work.years}</p>
              <div>
                <h3>{work.title}</h3>
                <p className="experience-company">{work.company}</p>
                <p className="experience-description">{work.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
