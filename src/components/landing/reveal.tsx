"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const revealIfReady = (entry: IntersectionObserverEntry) => {
      if (!entry.isIntersecting) return false;

      const rect = entry.boundingClientRect;
      const viewHeight = window.innerHeight;
      const reachedReadingLine = rect.top < viewHeight * 0.82;
      const visibleEnough = entry.intersectionRatio >= 0.24;
      const fullyVisible = rect.top >= 0 && rect.bottom <= viewHeight + 2;
      const atPageEnd =
        window.scrollY + viewHeight >= document.documentElement.scrollHeight - 8;

      return (reachedReadingLine && visibleEnough) || fullyVisible || atPageEnd;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (revealIfReady(entry)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.12, 0.24, 0.5, 1] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
