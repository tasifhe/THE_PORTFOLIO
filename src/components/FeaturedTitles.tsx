import React from "react";
import Link from "next/link";
import { projects } from "../data/projects";
import { ProjectMedia } from "./ProjectMedia";

const statusLabel = (s: string) => (s === "Released" ? "Out now" : s);

export function FeaturedTitles() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="titles" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-lede">A few projects I&apos;ve designed and built, from released games to titles in development.</p>
        </div>

        <div className="titles-list">
          {featured.map((p) => (
            <article key={p.slug} className="title-row">
              <Link href={`/work/${p.slug}`} className="title-row-media" tabIndex={-1} aria-hidden="true">
                <ProjectMedia project={p} sizes="(max-width: 991px) 100vw, 640px" />
              </Link>
              <div className="title-row-body">
                <p className="title-row-meta">
                  {statusLabel(p.status)} · {p.category.join(", ")}
                </p>
                <h3 className="title-row-name">
                  <Link href={`/work/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="title-row-role">{p.role}</p>
                <p className="title-row-hook">{p.hook}</p>
                <p className="title-row-links">
                  <Link href={`/work/${p.slug}`}>Read more</Link>
                  {p.storeUrl && (
                    <a href={p.storeUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
                  )}
                  {p.youtubeId && (
                    <a href={`https://www.youtube.com/watch?v=${p.youtubeId}`} target="_blank" rel="noopener noreferrer">Trailer</a>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
