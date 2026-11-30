import React from "react";

const socials = [
  { label: "Email", href: "mailto:tasif.grandfleet@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tasif-hossain-emon-70b372202/" },
  { label: "GitHub", href: "https://github.com/tasifHE" },
  { label: "GRANDFLEET", href: "https://grandfleet.studio" },
];

export function Footer() {
  return (
    <footer className="redesign-footer">
      <div className="container footer-row">
        <span className="footer-text">© {new Date().getFullYear()} Tasif Hossain Emon</span>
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
