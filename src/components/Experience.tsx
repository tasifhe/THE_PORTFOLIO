import React from "react";
import { experienceList } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="branching-timeline">
          {experienceList.map((exp) => (
            <div 
              key={exp.id} 
              className={`timeline-branch-item ${exp.alignment}`}
            >
              <div className="branch-card">
                <div className="branch-header">
                  <h3 className="branch-role">{exp.role}</h3>
                  <span className="branch-company">{exp.company}</span>
                  <span className="branch-period">{exp.period.replace(" - ", " – ")}</span>
                </div>
                <ul className="role-bullets">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
              <div className="branch-node-icon" aria-hidden="true">
                <i className={`bi ${exp.icon}`}></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
