import React from "react";
import { LuDownload, LuFileText, LuMail, LuPhone } from "react-icons/lu";
import Reveal from "./Reveal";
import { socialIcons } from "./socialIcons";

export default function About({ data }) {
  if (!data) return null;

  const years = new Date().getFullYear() - 2019;
  const bio = data.bio.replace("{years}", years);
  const network = data.social[0];
  const NetworkIcon = socialIcons[network.name];

  return (
    <section id="about">
      <Reveal className="container about-shell">
        <div className="about-copy">
          <p className="section-label">About</p>
          <h2>From a university website to an enterprise data platform</h2>
          <p className="about-bio">{bio}</p>
          <div className="about-actions">
            <a href={data.resume} download="Felix-Fernandez-Resume" className="button button-primary">
              <LuDownload aria-hidden="true" />Download resume
            </a>
            <a href={data.resume} target="_blank" rel="noreferrer" className="button button-secondary">
              <LuFileText aria-hidden="true" />View resume
            </a>
          </div>
        </div>
        <aside className="card about-contact-card">
          <h3>Contact details</h3>
          <ul className="contact-list">
            <li>
              <NetworkIcon aria-hidden="true" />
              <a href={network.url} target="_blank" rel="noreferrer">{data.name} on LinkedIn</a>
            </li>
            <li>
              <LuPhone aria-hidden="true" />
              <a href={`tel:${data.phone.replace(/[^\d+]/g, "")}`}>{data.phone}</a>
            </li>
            <li>
              <LuMail aria-hidden="true" />
              <a href={`mailto:${data.email}`}>{data.email}</a>
            </li>
          </ul>
        </aside>
      </Reveal>
    </section>
  );
}
