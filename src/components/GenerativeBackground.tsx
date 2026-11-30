"use client";
import React, { useEffect, useRef } from "react";

/**
 * Procedural "density field" grid behind the hero. Sized to its section (not the window),
 * DPR-aware, paused when off-screen or the tab is hidden, and drawn once (static) for
 * prefers-reduced-motion.
 */
export function GenerativeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000, tx: -1000, ty: -1000 };
    let w = 0;
    let h = 0;
    let time = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) draw();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.tx = -1000;
      pointer.ty = -1000;
    };

    const draw = () => {
      time += 0.005;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.fillStyle = "#0E0E0D";
      ctx.fillRect(0, 0, w, h);

      const spot = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 360);
      spot.addColorStop(0, "rgba(214, 178, 94, 0.05)");
      spot.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, w, h);

      const grid = 50;
      const cols = Math.ceil(w / grid) + 1;
      const rows = Math.ceil(h / grid) + 1;
      const px = (pointer.x - w / 2) * 0.01;
      const py = (pointer.y - h / 2) * 0.01;
      ctx.lineWidth = 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * grid + px;
          const y = j * grid + py;
          const wave = Math.sin(i * 0.2 + time) + Math.cos(j * 0.2 + time);
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const proximity = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 280);
          ctx.strokeStyle = `rgba(214, 178, 94, ${0.06 + proximity * 0.22})`;

          if (wave > 0.5) {
            ctx.beginPath();
            ctx.moveTo(x, y + grid / 2);
            ctx.lineTo(x + grid, y + grid / 2);
            ctx.stroke();
          } else if (wave < -0.5) {
            ctx.beginPath();
            ctx.moveTo(x + grid / 2, y);
            ctx.lineTo(x + grid / 2, y + grid);
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!reduceMotion && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(host);
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    draw();
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
