"use client";

import { useEffect, useRef } from "react";

export function ClosingSparkle({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let running = true;
    const particles = Array.from({ length: 18 }, () => ({
      x: Math.random(),
      y: 0.15 + Math.random() * 0.4,
      vx: (Math.random() - 0.5) * 0.0018,
      vy: 0.0008 + Math.random() * 0.0014,
      life: Math.random(),
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 0.008;
        if (p.y > 1 || p.life > 1) {
          p.x = Math.random();
          p.y = 0.1;
          p.life = 0;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(232, 208, 150, ${0.18 + (1 - p.life) * 0.28})`;
        ctx.arc(p.x * canvas.width, p.y * canvas.height, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}
