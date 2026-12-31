"use client";

import { useEffect, useRef, useState } from "react";
import { LUCKY_WISHES } from "@/lib/content";

const REVEAL_RATIO = 0.48;

function pickWish(exclude?: string) {
  const pool = exclude
    ? LUCKY_WISHES.filter((item) => item !== exclude)
    : [...LUCKY_WISHES];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function LuckyCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const [wish, setWish] = useState<string>(LUCKY_WISHES[0]);
  const [revealed, setRevealed] = useState(false);
  const chosen = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const paint = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, "#cbb57a");
      gradient.addColorStop(0.45, "#efe2b8");
      gradient.addColorStop(1, "#b89a58");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "rgba(90, 64, 24, 0.28)";
      ctx.font = "600 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Cào để mở lời chúc", rect.width / 2, rect.height / 2 + 4);
    };

    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, [revealed]);

  const measureReveal = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < sample.length; i += 16) {
      total += 1;
      if (sample[i] < 180) cleared += 1;
    }
    if (total > 0 && cleared / total >= REVEAL_RATIO) {
      setRevealed(true);
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: clientX - rect.left, y: clientY - rect.top };

    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "#000";
    ctx.fillStyle = "#000";
    ctx.lineWidth = 46;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (lastPoint.current) {
      ctx.beginPath();
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(point.x, point.y, 23, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPoint.current = point;
    measureReveal();
  };

  const resetCard = () => {
    chosen.current = true;
    lastPoint.current = null;
    setWish(pickWish(wish));
    setRevealed(false);
  };

  return (
    <div className="lucky-card">
      <div className="relative">
        <div className="lucky-wish">
          <p className="font-heading text-3xl text-ink sm:text-4xl">{wish}</p>
        </div>
        {!revealed ? (
          <canvas
            ref={canvasRef}
            className="lucky-foil"
            onPointerDown={(event) => {
              drawing.current = true;
              lastPoint.current = null;
              if (!chosen.current) {
                chosen.current = true;
                setWish(pickWish(wish));
              }
              event.currentTarget.setPointerCapture(event.pointerId);
              scratchAt(event.clientX, event.clientY);
            }}
            onPointerMove={(event) => {
              if (!drawing.current) return;
              scratchAt(event.clientX, event.clientY);
            }}
            onPointerUp={() => {
              drawing.current = false;
              lastPoint.current = null;
            }}
            onPointerCancel={() => {
              drawing.current = false;
              lastPoint.current = null;
            }}
          />
        ) : null}
      </div>
      {revealed ? (
        <button type="button" className="lucky-reset" onClick={resetCard}>
          Nhận lời chúc khác
        </button>
      ) : (
        <p className="mt-3 text-center text-xs text-ivory/55">
          Dùng chuột hoặc ngón tay để cào lớp phủ.
        </p>
      )}
    </div>
  );
}
