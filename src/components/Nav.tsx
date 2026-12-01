"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { IconClose, IconMenu } from "./Icons";

const links = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#titles", id: "titles", label: "Projects" },
  { href: "/#craft", id: "craft", label: "Craft" },
  { href: "/#work", id: "work", label: "All Work" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", mobileOpen);
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      const id = requestAnimationFrame(() => setActiveId(""));
      return () => cancelAnimationFrame(id);
    }

    const targets = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  const close = () => setMobileOpen(false);

  return (
    <header id="header" className="header fixed-top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link
          href="/"
          className="brand-name"
          aria-label="Tasif Hossain Emon — Home"
          onClick={close}
        >
          THE
        </Link>
        <nav id="navmenu" className="navmenu" aria-label="Primary">
          <ul className="nav-links" id="nav-links">
            {links.map((link) => {
              const isActive = pathname === "/" && activeId === link.id;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link-item ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={close}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href="/assets/CV/CV.pdf"
                className="nav-link-item"
                download="Tasif_Hossain_Emon_CV.pdf"
              >
                CV
              </a>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          className="mobile-nav-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="nav-links"
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
