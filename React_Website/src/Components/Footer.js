import React from "react";
import { LuArrowUp } from "react-icons/lu";
import { socialIcons } from "./socialIcons";

export default function Footer({ data }) {
  if (!data) return null;

  return (
    <footer>
      <div className="container footer-inner">
        <p className="copyright">&copy; {new Date().getFullYear()} {data.name}</p>
        <ul className="social-links">
          {data.social.map((network) => {
            const Icon = socialIcons[network.name];
            return (
              <li key={network.name}>
                <a href={network.url} target="_blank" rel="noreferrer" aria-label={network.name === "github" ? "GitHub" : "LinkedIn"}>
                  <Icon aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li>
            <a href="#home" aria-label="Back to top"><LuArrowUp aria-hidden="true" /></a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
