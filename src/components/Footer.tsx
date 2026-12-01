import React from "react";
import { CONTACT_EMAIL, SITE_NAME, SOCIALS } from "../data/site";

const socials = [
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "GitHub", href: SOCIALS.github },
  { label: "GRANDFLEET", href: SOCIALS.grandfleet },
];

export function Footer() {
  return (
    <footer className="redesign-footer">
      <div className="container footer-row">
        <span className="footer-text">
          © {new Date().getFullYear()} {SITE_NAME}
        </span>
        <ul className="footer-links">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
