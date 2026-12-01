"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { orderedProjects, type Project } from "../data/projects";
import { ProjectMedia } from "./ProjectMedia";
import { ProceduralCover } from "./ProceduralCover";
import { IconPlay } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

const year = (p: Project) =>
  p.completionDate.match(/\d{4}/)?.[0] ?? (p.status === "Completed" ? "" : "In development");
const studio = (p: Project) =>
  p.studioOrClient.name === "Shanto-Mariam University of Creative Technology"
    ? "University project"
    : p.studioOrClient.name;
const cover = (p: Project) => p.heroImage ?? p.screenshots[0]?.src;

function WorkCard({ project, index }: { project: Project; index: number }) {
  const [previewing, setPreviewing] = useState(false);
  const img = cover(project);

  return (
    <article
      className={`work-card ${index === 0 ? "work-card--lead" : ""} ${previewing ? "is-previewing" : ""}`}
      style={{ ["--i" as string]: index }}
      onPointerEnter={project.demoVideo ? () => setPreviewing(true) : undefined}
      onPointerLeave={project.demoVideo ? () => setPreviewing(false) : undefined}
      onFocus={project.demoVideo ? () => setPreviewing(true) : undefined}
      onBlur={project.demoVideo ? () => setPreviewing(false) : undefined}
    >
      <div className="work-card-media">
        {img ? (
          <ProjectMedia
            project={{ ...project, heroImage: img }}
            playing={project.demoVideo ? previewing : undefined}
            sizes={
              index === 0
                ? "(max-width: 640px) 100vw, (max-width: 1100px) 100vw, 800px"
                : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px"
            }
          />
        ) : (
          <ProceduralCover seed={project.slug} label={project.category.join(" · ")} />
        )}
        {project.status !== "Completed" && (
          <span className="work-card-badge">
            {project.status === "Released" ? "Out now" : "In development"}
          </span>
        )}
        {project.demoVideo && (
          <span className="work-card-preview-pill" aria-hidden="true">
            <IconPlay size={10} /> Preview
          </span>
        )}
      </div>
      <div className="work-card-body">
        <p className="work-card-meta">
          {studio(project)}
          {year(project) && ` · ${year(project)}`}
        </p>
        <h3 className="work-card-title">
          <Link href={`/work/${project.slug}`} className="work-card-link">
            {project.title}
          </Link>
        </h3>
        <p className="work-card-role">{project.role}</p>
        <p className="work-card-hook">{project.hook}</p>
        <p className="work-card-tags">{project.techStack.slice(0, 4).join(" · ")}</p>
      </div>
    </article>
  );
}

export function WorkGrid() {
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    orderedProjects.forEach((p) =>
      p.category.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1))
    );
    return [
      ["All", orderedProjects.length] as const,
      ...Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
    ];
  }, []);

  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? orderedProjects
      : orderedProjects.filter((p) => p.category.includes(active));

  return (
    <section id="work" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header work-header">
            <div>
              <h2 className="section-title">All Projects</h2>
              <p className="section-lede">
                Shipped games, studio work, level design, gameplay systems and procedural tools, each with notes on the problem and how I approached it.
              </p>
            </div>
            <p className="work-count" aria-live="polite">
              <span>{String(filtered.length).padStart(2, "0")}</span> /{" "}
              {String(orderedProjects.length).padStart(2, "0")}
            </p>
          </div>
        </ScrollReveal>

        <div className="work-tabs" role="group" aria-label="Filter projects by category">
          {categories.map(([cat]) => (
            <button
              key={cat}
              type="button"
              aria-pressed={active === cat}
              className={`work-tab ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="work-grid" key={active}>
          {filtered.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
