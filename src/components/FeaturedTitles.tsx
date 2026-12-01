import React from "react";
import Link from "next/link";
import { projects } from "../data/projects";
import { ProjectMedia } from "./ProjectMedia";
import { IconArrowRight, IconArrowUpRight } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

const statusLabel = (s: string) => (s === "Released" ? "Out now" : s);

export function FeaturedTitles() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="titles" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-lede">
              A few projects I&apos;ve designed and built, from released games to titles in development.
            </p>
          </div>
        </ScrollReveal>

        <div className="titles-list">
          {featured.map((p, idx) => (
            <ScrollReveal
              key={p.slug}
              as="article"
              className={`title-row ${idx % 2 === 1 ? "title-row--reverse" : ""}`}
              delayMs={idx * 60}
            >
              <Link
                href={`/work/${p.slug}`}
                className="title-row-media"
                tabIndex={-1}
                aria-hidden="true"
              >
                <ProjectMedia
                  project={p}
                  sizes="(max-width: 991px) 100vw, 640px"
                  eager={idx === 0}
                />
              </Link>
              <div className="title-row-body">
                <div className="title-row-top">
                  <span className="title-row-index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="title-row-meta">
                    {statusLabel(p.status)} · {p.category.join(", ")}
                  </p>
                  {p.highlight && (
                    <span className="title-row-highlight">{p.highlight}</span>
                  )}
                </div>
                <h3 className="title-row-name">
                  <Link href={`/work/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="title-row-role">{p.role}</p>
                <p className="title-row-hook">{p.hook}</p>
                {p.designFocus && (
                  <p className="title-row-focus">
                    <span>Design challenge</span>
                    {p.designFocus}
                  </p>
                )}
                <p className="title-row-links">
                  <Link href={`/work/${p.slug}`}>
                    Read more <IconArrowRight />
                  </Link>
                  {p.storeUrl && (
                    <a href={p.storeUrl} target="_blank" rel="noopener noreferrer">
                      Google Play <IconArrowUpRight />
                    </a>
                  )}
                  {p.youtubeId && (
                    <a
                      href={`https://www.youtube.com/watch?v=${p.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Trailer <IconArrowUpRight />
                    </a>
                  )}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
