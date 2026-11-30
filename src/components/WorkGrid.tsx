"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { projects, type Project } from "../data/projects";
import { ProjectMedia } from "./ProjectMedia";
import { ProceduralCover } from "./ProceduralCover";

// Every project, shipped games first, then studio/design-lead work.
const ORDER = ["drive-train", "parcel-jam", "tap-arrow-flow", "pcp", "drawnscape", "rawwar", "pgw", "pgw-forest", "tpc", "protocol-zero", "greybox-vertical-slice"];
const rank = (p: Project) => {
  const i = ORDER.indexOf(p.slug);
  return i === -1 ? ORDER.length : i;
};
const archive = [...projects].sort((a, b) => rank(a) - rank(b));

const year = (p: Project) => p.completionDate.match(/\d{4}/)?.[0] ?? (p.status === "Completed" ? "" : "In development");
const studio = (p: Project) =>
  p.studioOrClient.name === "Shanto-Mariam University of Creative Technology" ? "University project" : p.studioOrClient.name;
const cover = (p: Project) => p.heroImage ?? p.screenshots[0]?.src;

export function WorkGrid() {
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    archive.forEach((p) => p.category.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)));
    return [["All", archive.length] as const, ...Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))];
  }, []);

  const [active, setActive] = useState("All");
  const filtered = active === "All" ? archive : archive.filter((p) => p.category.includes(active));

  return (
    <section id="work" className="section-padding">
      <div className="container">
        <div className="section-header work-header">
          <div>
            <h2 className="section-title">All Projects</h2>
            <p className="section-lede">
              Shipped games, studio work, level design, gameplay systems and procedural tools, each with notes on the problem and how I approached it.
            </p>
          </div>
          <p className="work-count" aria-live="polite">
            <span>{String(filtered.length).padStart(2, "0")}</span> / {String(archive.length).padStart(2, "0")}
          </p>
        </div>

        <div className="work-tabs" role="tablist" aria-label="Filter projects by category">
          {categories.map(([cat]) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              className={`work-tab ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="work-grid" key={active}>
          {filtered.map((p, i) => {
            const img = cover(p);
            return (
              <article
                key={p.slug}
                className={`work-card ${i === 0 ? "work-card--lead" : ""}`}
                style={{ ["--i" as string]: i }}
              >
                <div className="work-card-media">
                  {img ? (
                    <ProjectMedia
                      project={{ ...p, heroImage: img }}
                      sizes={i === 0 ? "(max-width: 640px) 100vw, (max-width: 1100px) 100vw, 800px" : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px"}
                    />
                  ) : (
                    <ProceduralCover seed={p.slug} label={p.category.join(" · ")} />
                  )}
                  {p.status !== "Completed" && (
                    <span className="work-card-badge">{p.status === "Released" ? "Out now" : "In development"}</span>
                  )}
                </div>
                <div className="work-card-body">
                  <p className="work-card-meta">
                    {studio(p)}
                    {year(p) && ` · ${year(p)}`}
                  </p>
                  <h3 className="work-card-title">
                    <Link href={`/work/${p.slug}`} className="work-card-link">{p.title}</Link>
                  </h3>
                  <p className="work-card-role">{p.role}</p>
                  <p className="work-card-hook">{p.hook}</p>
                  <p className="work-card-tags">{p.techStack.slice(0, 4).join(" · ")}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
