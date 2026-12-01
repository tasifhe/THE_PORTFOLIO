import React from "react";
import Image from "next/image";
import { yearsOfExperience } from "../data/site";
import { ScrollReveal } from "./ScrollReveal";

const achievements = [
  "5th place, BUET Game Jam 2023",
  "ICPC Dhaka Regional 2023, onsite finalist (183rd)",
  "Runner-up, intra-department software competition",
];

export function About() {
  const stats = [
    { label: "Experience", value: `${yearsOfExperience()}+ Years` },
    { label: "Location", value: "Dhaka, BD" },
    { label: "Education", value: "BSc CSE, SMUCT" },
    { label: "Status", value: "Open to work" },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">About</h2>
          </div>
          <div className="about-grid">
            <div className="profile-card">
              <div className="profile-img-wrapper">
                <Image
                  src="/assets/img/Potfolio_Pic_V2.webp"
                  alt="Tasif Hossain Emon"
                  width={640}
                  height={640}
                  sizes="(max-width: 991px) 90vw, 280px"
                />
              </div>
              <ul className="profile-details-list">
                {stats.map((s) => (
                  <li key={s.label} className="profile-detail-item">
                    <span className="profile-detail-label">{s.label}</span>
                    <span className="profile-detail-value">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-bio-card">
              <p className="bio-lead">
                I&apos;m a game designer who builds what I design. In {yearsOfExperience()} years I&apos;ve gone from junior Unity developer to leading design teams. Today I co-run GRANDFLEET, where we design and ship our own mobile games.
              </p>
              <p className="bio-text">
                My focus is the part players feel: level flow and pacing, progression loops, and tuning numbers until a mechanic is fun rather than just functional. I prototype in Unity myself, so ideas get tested in-engine instead of staying on paper.
              </p>
              <p className="bio-text">
                Outside of work I do competitive programming, and I keep coming back to procedural generation: worlds, forests and levels built from rules rather than by hand.
              </p>
              <div className="achievements">
                <div className="info-meta-label">Recognition</div>
                <ul>
                  {achievements.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
