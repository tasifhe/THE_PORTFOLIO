import React from "react";
import Link from "next/link";
import { GenerativeBackground } from "./GenerativeBackground";

export function Hero() {
  return (
    <section id="hero" className="hero-redesign">
      <GenerativeBackground />
      <div className="container hero-layout">
        <p className="hero-kicker">Lead Game Designer · Dhaka, Bangladesh</p>
        <h1 className="hero-main-title">Tasif Hossain Emon</h1>
        <p className="hero-description">
          I design levels, systems and progression, and build them myself in Unity. Co-founder of{" "}
          <a href="https://grandfleet.studio" target="_blank" rel="noopener noreferrer">GRANDFLEET</a>, where we make our own
          mobile games, and lead game designer at Ghost Interactive.
        </p>
        <div className="hero-links">
          <Link href="#titles">Featured projects <i className="bi bi-arrow-down" aria-hidden="true"></i></Link>
          <a href="/assets/CV/CV.pdf" download="Tasif_Hossain_Emon_CV.pdf">Download CV</a>
          <Link href="#contact">Contact</Link>
        </div>
      </div>
    </section>
  );
}
