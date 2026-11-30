"use client";
import React, { useRef } from "react";
import Image from "next/image";
import type { Project } from "../data/projects";

function categoryIcon(categories: string[]): string {
  if (categories.includes("VFX")) return "bi-stars";
  if (categories.includes("Level Design")) return "bi-map";
  if (categories.includes("Mobile")) return "bi-phone";
  if (categories.includes("Procedural")) return "bi-cpu";
  if (categories.includes("Mechanics")) return "bi-controller";
  return "bi-joystick";
}

/**
 * Card artwork. If the project has a demo clip, it's only fetched (preload="none")
 * and played while the card is hovered or focused, instead of a multi-MB GIF
 * downloading for every visitor.
 */
export function ProjectMedia({ project, sizes, eager }: { project: Project; sizes: string; eager?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const play = () => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  };
  const pause = () => video.current?.pause();

  if (!project.heroImage) {
    return (
      <div className="media-pending">
        <i className={`bi ${categoryIcon(project.category)}`} aria-hidden="true"></i>
        <span>Screenshots coming soon</span>
      </div>
    );
  }

  return (
    <div
      className={`media-frame ${project.demoVideo ? "has-video" : ""}`}
      onPointerEnter={play}
      onPointerLeave={pause}
      onFocus={play}
      onBlur={pause}
    >
      <Image
        src={project.heroImage}
        alt=""
        fill
        sizes={sizes}
        className="static-img"
        style={{ objectFit: "cover" }}
        loading={eager ? "eager" : "lazy"}
      />
      {project.demoVideo && (
        <video ref={video} className="demo-video" src={project.demoVideo} muted loop playsInline preload="none" aria-hidden="true" />
      )}
    </div>
  );
}
