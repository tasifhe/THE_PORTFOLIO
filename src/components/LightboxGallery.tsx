"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconClose, IconExpand } from "./Icons";

type Shot = { src: string; caption: string };

export function LightboxGallery({
  shots,
  startEager,
}: {
  shots: Shot[];
  startEager: boolean;
}) {
  const [active, setActive] = useState<Shot | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [active]);

  if (shots.length === 0) return null;

  return (
    <>
      {shots.map((shot, idx) => (
        <figure key={shot.src} className="details-media-item">
          <button
            type="button"
            className="shot-trigger"
            onClick={() => setActive(shot)}
            aria-label={`Inspect screenshot: ${shot.caption}`}
          >
            <Image
              src={shot.src}
              alt={shot.caption}
              width={1200}
              height={675}
              sizes="(max-width: 991px) 100vw, 760px"
              loading={idx === 0 && startEager ? "eager" : "lazy"}
            />
            <span className="shot-zoom-cue" aria-hidden="true">
              <IconExpand size={13} /> Inspect
            </span>
          </button>
          <figcaption className="image-caption">{shot.caption}</figcaption>
        </figure>
      ))}

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label={active?.caption ?? "Screenshot preview"}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActive(null);
        }}
      >
        {active && (
          <div className="lightbox-body">
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActive(null)}
              aria-label="Close preview"
            >
              <IconClose size={18} />
            </button>
            <Image
              src={active.src}
              alt={active.caption}
              width={1600}
              height={900}
              className="lightbox-img"
              sizes="92vw"
            />
            <p className="lightbox-caption">{active.caption}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
