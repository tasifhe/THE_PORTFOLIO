import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project, projects } from "../data/projects";

export function ProjectDetail({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const hasMedia = project.youtubeId || project.screenshots.length > 0;

  return (
    <main id="main" className="main portfolio-page">
      <section className="portfolio-details-hero">
        <div className="container">
          <Link href={project.featured ? "/#titles" : "/#work"} className="back-link">
            <i className="bi bi-arrow-left" aria-hidden="true"></i> All work
          </Link>
          <div className="details-badges">
            <span className="details-category-badge">{project.category.join(" / ")}</span>
            <span className="details-category-badge details-status">{project.status}</span>
          </div>
          <h1 className="details-title">{project.title}</h1>
          <p className="details-hook">{project.hook}</p>
          {(project.storeUrl || project.youtubeId) && (
            <div className="hero-actions" style={{ marginTop: "1.75rem" }}>
              {project.storeUrl && (
                <a href={project.storeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary-gold">
                  Google Play
                </a>
              )}
              {project.youtubeId && (
                <a href={`https://www.youtube.com/watch?v=${project.youtubeId}`} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
                  Watch trailer
                </a>
              )}
            </div>
          )}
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
              {project.screenshots.map((shot, idx) => (
                <figure key={shot.src} className="details-media-item">
                  <Image
                    src={shot.src}
                    alt={shot.caption}
                    width={1200}
                    height={675}
                    sizes="(max-width: 991px) 100vw, 760px"
                    loading={idx === 0 && !project.youtubeId ? "eager" : "lazy"}
                  />
                  <figcaption className="image-caption">
                                        {shot.caption}
                  </figcaption>
                </figure>
              ))}
              {!hasMedia && project.heroImage && (
                <figure className="details-media-item">
                  <Image src={project.heroImage} alt={`${project.title} key art`} width={1200} height={630} sizes="(max-width: 991px) 100vw, 760px" loading="eager" />
                </figure>
              )}
              {!hasMedia && !project.heroImage && (
                <div className="details-media-item media-pending">
                  <i className="bi bi-images" aria-hidden="true"></i>
                  <span>Screenshots coming soon</span>
                                  </div>
              )}
            </div>

            <aside className="details-info-panel">
              <h2 className="info-panel-title">Details</h2>
              <dl className="info-meta-list">
                <div className="info-meta-group">
                  <dt className="info-meta-label">{project.studioOrClient.label}</dt>
                  <dd className="info-meta-value">{project.studioOrClient.name}</dd>
                </div>
                <div className="info-meta-group">
                  <dt className="info-meta-label">Role</dt>
                  <dd className="info-meta-value">{project.role}</dd>
                </div>
                <div className="info-meta-group">
                  <dt className="info-meta-label">Date</dt>
                  <dd className="info-meta-value">{project.completionDate}</dd>
                </div>
                <div className="info-meta-group">
                  <dt className="info-meta-label">Duration</dt>
                  <dd className="info-meta-value">{project.duration}</dd>
                </div>
              </dl>

              <h2 className="info-panel-title" style={{ marginTop: "2rem" }}>
                Overview
              </h2>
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
                <div className="project-tech-pills" style={{ marginTop: "0.5rem" }}>
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <nav className="project-pager" aria-label="More projects">
            <Link href={`/work/${prev.slug}`} className="pager-link">
              <span className="info-meta-label"><i className="bi bi-arrow-left" aria-hidden="true"></i> Previous</span>
              <span className="pager-title">{prev.title}</span>
            </Link>
            <Link href={`/work/${next.slug}`} className="pager-link pager-link--next">
              <span className="info-meta-label">Next <i className="bi bi-arrow-right" aria-hidden="true"></i></span>
              <span className="pager-title">{next.title}</span>
            </Link>
          </nav>

          <div className="text-center detail-cta">
            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>Building something like this?</h2>
            <Link href="/#contact" className="btn-primary-gold">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
