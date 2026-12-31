"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
};

type Rocket = {
  x: number;
  y: number;
  px: number;
  py: number;
  vy: number;
  targetY: number;
  color: string;
};

const COLORS = ["#f0d48a", "#e4d2a0", "#fff6df", "#c4b5fd", "#a78bfa", "#f6f0e6"];
const SHOW_MS = 7800;
const FADE_MS = 900;

export function OpeningFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let running = true;
    let fading = false;
    let width = 0;
    let height = 0;
    const startedAt = performance.now();
    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const burst = (x: number, y: number, color: string) => {
      const count = width < 640 ? 46 : 68;
      const reach = width < 640 ? 3.4 : 4.6;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.12;
        const speed = reach * (0.45 + Math.random() * 0.7);
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 52 + Math.random() * 28,
          color:
            Math.random() > 0.28
              ? color
              : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1.6 + Math.random() * 2.1,
        });
      }
    };

    const launch = () => {
      const side = Math.random() > 0.5;
      const x = side
        ? width * (0.08 + Math.random() * 0.28)
        : width * (0.64 + Math.random() * 0.28);
      rockets.push({
        x,
        y: height * 0.72,
        px: x,
        py: height * 0.72,
        vy: -(8.6 + Math.random() * 2.8),
        targetY: height * (0.08 + Math.random() * 0.22),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    resize();
    window.addEventListener("resize", resize);

    launch();
    launch();
    burst(width * 0.22, height * 0.16, "#f0d48a");
    burst(width * 0.78, height * 0.14, "#c4b5fd");

    let lastLaunch = 0;
    const tick = (time: number) => {
      if (!running) return;
      const elapsed = time - startedAt;
      ctx.clearRect(0, 0, width, height);

      if (!fading && elapsed < SHOW_MS - 900 && time - lastLaunch > 540) {
        launch();
        if (Math.random() > 0.35) launch();
        lastLaunch = time;
      }

      if (!fading && elapsed >= SHOW_MS) {
        fading = true;
        canvas.style.transition = `opacity ${FADE_MS}ms ease`;
        canvas.style.opacity = "0";
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.px = rocket.x;
        rocket.py = rocket.y;
        rocket.y += rocket.vy;
        rocket.vy += 0.055;
        ctx.beginPath();
        ctx.strokeStyle = rocket.color;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 2;
        ctx.moveTo(rocket.px, rocket.py);
        ctx.lineTo(rocket.x, rocket.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        if (rocket.vy >= -1.2 || rocket.y <= rocket.targetY) {
          burst(rocket.x, rocket.y, rocket.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.028;
        p.vx *= 0.984;
        const alpha = Math.max(1 - p.life / p.maxLife, 0);
        ctx.beginPath();
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (p.life >= p.maxLife) particles.splice(i, 1);
      }

      if (
        fading &&
        elapsed >= SHOW_MS + FADE_MS &&
        particles.length === 0 &&
        rockets.length === 0
      ) {
        running = false;
        ctx.clearRect(0, 0, width, height);
        return;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2]"
    />
  );
}
