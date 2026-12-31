"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  hue: number;
  size: number;
};

const COLORS = [265, 280, 48, 42, 200];

export function Fireworks({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let running = true;
    const particles: Particle[] = [];
    const rockets: { x: number; y: number; vy: number; hue: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const burst = (x: number, y: number, hue: number) => {
      const count = window.innerWidth < 640 ? 28 : 46;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 1.4 + Math.random() * 3.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 50 + Math.random() * 28,
          hue: hue + (Math.random() * 18 - 9),
          size: 1.4 + Math.random() * 1.8,
        });
      }
    };

    const launch = () => {
      rockets.push({
        x: window.innerWidth * (0.12 + Math.random() * 0.76),
        y: window.innerHeight,
        vy: -(7.5 + Math.random() * 3.5),
        hue: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    resize();
    window.addEventListener("resize", resize);

    let lastLaunch = 0;
    const tick = (time: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (time - lastLaunch > 700) {
        launch();
        if (Math.random() > 0.45) launch();
        lastLaunch = time;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.y += rocket.vy;
        rocket.vy += 0.045;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${rocket.hue}, 90%, 70%, 0.95)`;
        ctx.arc(rocket.x, rocket.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        if (rocket.vy >= -1.2 || rocket.y < window.innerHeight * 0.22) {
          burst(rocket.x, rocket.y, rocket.hue);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.985;
        const alpha = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 92%, 68%, ${Math.max(alpha, 0)})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        if (p.life >= p.maxLife) particles.splice(i, 1);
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
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
