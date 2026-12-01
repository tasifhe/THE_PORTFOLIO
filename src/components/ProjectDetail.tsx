import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project, orderedProjects } from "../data/projects";
import { ProceduralCover } from "./ProceduralCover";
import { LightboxGallery } from "./LightboxGallery";
import { IconArrowLeft, IconArrowRight, IconArrowUpRight } from "./Icons";

export function ProjectDetail({ project }: { project: Project }) {
  const index = orderedProjects.findIndex((p) => p.slug === project.slug);
  const prev = orderedProjects[(index - 1 + orderedProjects.length) % orderedProjects.length];
  const next = orderedProjects[(index + 1) % orderedProjects.length];
  const hasMedia = Boolean(
    project.youtubeId || project.demoVideo || project.screenshots.length > 0
  );

  return (
    <main id="main" className="main portfolio-page">
      <section className="portfolio-details-hero">
        <div className="container">
          <Link href={project.featured ? "/#titles" : "/#work"} className="back-link">
            <IconArrowLeft size={15} /> All work
          </Link>
          <div className="details-badges">
            <span className="details-category-badge">{project.category.join(" / ")}</span>
            <span className="details-category-badge details-status">{project.status}</span>
          </div>
          <h1 className="details-title">{project.title}</h1>
          <p className="details-hook">{project.hook}</p>
          {(project.storeUrl || project.youtubeId) && (
            <div className="hero-actions">
              {project.storeUrl && (
                <a
                  href={project.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-gold"
                >
                  Google Play <IconArrowUpRight />
                </a>
              )}
              {project.youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                >
                  Watch trailer <IconArrowUpRight />
                </a>
              )}
            </div>
          )}

          <dl className="details-snapshot">
            <div className="details-snapshot-item">
              <dt>{project.studioOrClient.label}</dt>
              <dd>{project.studioOrClient.name}</dd>
            </div>
            <div className="details-snapshot-item">
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className="details-snapshot-item">
              <dt>Date</dt>
              <dd>{project.completionDate}</dd>
            </div>
            <div className="details-snapshot-item">
              <dt>Scope</dt>
              <dd>{project.duration}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container">
          <div className="details-grid">
            <div className="details-media-gallery">
              {project.youtubeId && (
                <div className="details-media-item video-embed">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`}
                    title={`${project.title} trailer`}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              )}

              {project.demoVideo && (
                <figure className="details-media-item">
                  <video
                    className="details-demo-video"
                    src={project.demoVideo}
                    poster={project.heroImage}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                  />
                  <figcaption className="image-caption">
                    In-engine gameplay capture
                  </figcaption>
                </figure>
              )}

              <LightboxGallery
                shots={project.screenshots}
                startEager={!project.youtubeId && !project.demoVideo}
              />

              {!hasMedia && project.heroImage && (
                <figure className="details-media-item">
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} key art`}
                    width={1200}
                    height={630}
                    sizes="(max-width: 991px) 100vw, 760px"
                    loading="eager"
                  />
                </figure>
              )}

              {!hasMedia && !project.heroImage && (
                <figure className="details-media-item">
                  <div className="details-procedural-frame">
                    <ProceduralCover
                      seed={project.slug}
                      label={project.category.join(" · ")}
                    />
                  </div>
                  <figcaption className="image-caption">
                    In-engine visuals coming soon
                  </figcaption>
                </figure>
              )}
            </div>

            <aside className="details-info-panel">
              <h2 className="info-panel-title">Design Breakdown</h2>
              <div className="info-meta-group">
                <span className="info-meta-label">The Problem</span>
                <p className="bio-text detail-copy">{project.problem}</p>
              </div>
              <div className="info-meta-group">
                <span className="info-meta-label">The Approach</span>
                <p className="bio-text detail-copy">{project.approach}</p>
              </div>
              {project.results && (
                <div className="info-meta-group">
                  <span className="info-meta-label">Results</span>
                  <p className="bio-text detail-copy">{project.results}</p>
                </div>
              )}

              <div className="info-meta-group">
                <span className="info-meta-label">Tech Stack</span>
                <div className="project-tech-pills">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <nav className="project-pager" aria-label="More projects">
            <Link href={`/work/${prev.slug}`} className="pager-link">
              <span className="info-meta-label">
                <IconArrowLeft size={13} /> Previous
              </span>
              <span className="pager-title">{prev.title}</span>
            </Link>
            <Link href={`/work/${next.slug}`} className="pager-link pager-link--next">
              <span className="info-meta-label">
                Next <IconArrowRight size={13} />
              </span>
              <span className="pager-title">{next.title}</span>
            </Link>
          </nav>

          <div className="text-center detail-cta">
            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
              Building something like this?
            </h2>
            <Link href="/#contact" className="btn-primary-gold">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
