import React from "react";
import Link from "next/link";
import { craftPillars, toolbox } from "../data/craft";
import { IconArrowRight } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

export function DesignCraft() {
  return (
    <section id="craft" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">Design Craft</h2>
            <p className="section-lede">
              How I approach games as a lead designer—from core loop math to level pacing and in-engine prototyping.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="craft-grid">
            {craftPillars.map((pillar) => (
              <article key={pillar.index} className="craft-card">
                <div className="craft-card-head">
                  <span className="craft-index">{pillar.index}</span>
                  <h3 className="craft-title">{pillar.title}</h3>
                </div>
                <p className="craft-thesis">{pillar.thesis}</p>
                <div className="craft-tags">
                  {pillar.disciplines.map((d) => (
                    <span key={d} className="craft-tag">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="craft-proof">
                  <span className="craft-proof-label">See it in</span>
                  <div className="craft-proof-links">
                    {pillar.proof.map((item) => (
                      <Link key={item.href} href={item.href}>
                        {item.label} <IconArrowRight size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="craft-toolbox">
            <span className="info-meta-label">Tools &amp; Engines</span>
            <div className="craft-toolbox-items">
              {toolbox.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
