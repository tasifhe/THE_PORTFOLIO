"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import type { Project } from "../data/projects";

/**
 * Card artwork. If the project has a demo clip, it's only fetched (preload="none")
 * and played while the parent card (or frame) is hovered or focused, instead of a
 * multi-MB GIF downloading for every visitor.
 */
export function ProjectMedia({
  project,
  sizes,
  eager,
  playing,
}: {
  project: Project;
  sizes: string;
  eager?: boolean;
  playing?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  };

  const pause = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
  };

  useEffect(() => {
    if (playing === undefined) return;
    if (playing) play();
    else pause();
  }, [playing]);

  if (!project.heroImage) {
    return (
      <div className="media-pending">
        <span>Screenshots coming soon</span>
      </div>
    );
  }

  return (
    <div
      className={`media-frame ${project.demoVideo ? "has-video" : ""}`}
      onPointerEnter={playing === undefined ? play : undefined}
      onPointerLeave={playing === undefined ? pause : undefined}
      onFocus={playing === undefined ? play : undefined}
      onBlur={playing === undefined ? pause : undefined}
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
        <video
          ref={video}
          className="demo-video"
          src={project.demoVideo}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
