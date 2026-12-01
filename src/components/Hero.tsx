import React from "react";
import Link from "next/link";
import { GenerativeBackground } from "./GenerativeBackground";
import { IconArrowDown } from "./Icons";
import { SOCIALS, yearsOfExperience } from "../data/site";

export function Hero() {
  return (
    <section id="hero" className="hero-redesign">
      <GenerativeBackground />
      <div className="container hero-layout">
        <p className="hero-kicker">Lead Game Designer · Dhaka, Bangladesh</p>
        <h1 className="hero-main-title">Tasif Hossain Emon</h1>
        <p className="hero-description">
          I design levels, systems and progression, and build them myself in Unity. Co-founder &amp; Lead Game Designer at{" "}
          <a href={SOCIALS.grandfleet} target="_blank" rel="noopener noreferrer">
            GRANDFLEET
          </a>
          , where we make our own mobile games.
        </p>
        <div className="hero-links">
          <Link href="#titles">
            Featured projects <IconArrowDown />
          </Link>
          <a href="/assets/CV/CV.pdf" download="Tasif_Hossain_Emon_CV.pdf">
            Download CV
          </a>
          <Link href="#contact">Contact</Link>
        </div>
      </div>

      <div className="container hero-credits">
        <ul className="hero-credits-list">
          <li>
            <strong>Co-founder</strong> · GRANDFLEET
          </li>
          <li>
            <strong>{yearsOfExperience()}+ Years</strong> · Systems, Levels &amp; Unity
          </li>
          <li>
            <Link href="#about">Scroll to explore ↓</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
