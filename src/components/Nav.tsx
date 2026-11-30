"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#titles", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", mobileOpen);
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <Link href="/" className="brand-name" onClick={close}>
          Tasif Hossain Emon
        </Link>
        <nav id="navmenu" className="navmenu" aria-label="Primary">
          <ul className="nav-links" id="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav-link-item" onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/assets/CV/CV.pdf" className="nav-link-item" download="Tasif_Hossain_Emon_CV.pdf">CV</a>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          className={`mobile-nav-toggle bi ${mobileOpen ? "bi-x" : "bi-list"}`}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="nav-links"
        />
      </div>
    </header>
  );
}
