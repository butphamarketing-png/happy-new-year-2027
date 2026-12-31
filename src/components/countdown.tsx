"use client";

import { useEffect, useRef, useState } from "react";
import { NEW_YEAR_TARGET } from "@/lib/greeting";

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
};

function getRemaining(now: number): Remaining {
  const diff = NEW_YEAR_TARGET.getTime() - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    arrived: false,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Countdown({ onArrive }: { onArrive?: () => void }) {
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  const arrivedRef = useRef(false);

  useEffect(() => {
    const update = () => {
      const next = getRemaining(Date.now());
      setRemaining(next);
      if (next.arrived && !arrivedRef.current) {
        arrivedRef.current = true;
        onArrive?.();
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [onArrive]);

  if (!remaining) {
    return (
      <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
        {["Ngày", "Giờ", "Phút", "Giây"].map((label) => (
          <div
            key={label}
            className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3 text-center"
          >
            <div className="font-heading text-2xl text-gold sm:text-3xl">--</div>
            <div className="mt-1 text-[11px] tracking-[0.18em] text-violet-200/70 uppercase">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (remaining.arrived) {
    return (
      <p className="rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-center text-sm text-gold sm:text-base">
        Năm mới 2027 đã đến. Chúc Quý khách một khởi đầu rực rỡ.
      </p>
    );
  }

  const units = [
    { label: "Ngày", value: remaining.days },
    { label: "Giờ", value: remaining.hours },
    { label: "Phút", value: remaining.minutes },
    { label: "Giây", value: remaining.seconds },
  ];

  return (
    <div>
      <p className="mb-3 text-center text-xs tracking-[0.22em] text-violet-200/80 uppercase">
        Đếm ngược đến 00:00 ngày 01.01.2027
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3 text-center shadow-[0_0_30px_rgba(139,124,246,0.12)]"
          >
            <div className="font-heading text-2xl text-gold tabular-nums sm:text-3xl">
              {pad(unit.value)}
            </div>
            <div className="mt-1 text-[11px] tracking-[0.18em] text-violet-200/70 uppercase">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
