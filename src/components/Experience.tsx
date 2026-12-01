import React from "react";
import { experienceList } from "../data/experience";
import { IconBulb, IconCode, IconGamepad, IconMap, IconRocket } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  "bi-rocket": IconRocket,
  "bi-controller": IconGamepad,
  "bi-lightbulb": IconBulb,
  "bi-map": IconMap,
  "bi-code-slash": IconCode,
};

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">Experience</h2>
            <p className="section-lede">
              Six years across indie studios and production teams, progressing from Unity gameplay engineering to leading game design.
            </p>
          </div>
        </ScrollReveal>

        <div className="branching-timeline">
          {experienceList.map((exp, idx) => {
            const Icon = iconMap[exp.icon] ?? IconGamepad;
            return (
              <ScrollReveal
                key={exp.id}
                as="article"
                className={`timeline-branch-item ${exp.alignment}`}
                delayMs={idx * 45}
              >
                <div className="branch-card">
                  <div className="branch-header">
                    <h3 className="branch-role">{exp.role}</h3>
                    <span className="branch-company">{exp.company}</span>
                    <span className="branch-period">
                      {exp.period.replace(" - ", " – ")}
                    </span>
                  </div>
                  <ul className="role-bullets">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <div className="branch-node-icon" aria-hidden="true">
                  <Icon size={17} />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
