"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { WAVEFORM } from "@/lib/content";

function formatTime(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "--:--";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function AudioPlayer({
  started,
  playing,
  muted,
  currentTime,
  duration,
  onTogglePlay,
  onToggleMute,
  onSeek,
}: {
  started: boolean;
  playing: boolean;
  muted: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onSeek: (ratio: number) => void;
}) {
  const progress = duration > 0 ? currentTime / duration : 0;

  return (
    <div className="audio-player mx-auto w-full max-w-xl">
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          className="audio-play"
          onClick={onTogglePlay}
          disabled={!started}
          aria-label={playing ? "Tạm dừng lời chúc" : "Phát lời chúc"}
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <div>
              <p className="text-sm font-medium text-ivory">
                Lời chúc từ Bứt Phá Marketing
              </p>
              <p className="text-xs text-ivory/60">Chúc mừng năm mới 2027</p>
            </div>
            <p className="text-xs tabular-nums text-champagne/90">
              {currentTime > 0 ? formatTime(currentTime) : "00:00"} / {formatTime(duration)}
            </p>
          </div>

          <div className="mt-3 flex h-8 items-end gap-[3px]" aria-hidden="true">
            {WAVEFORM.map((peak, index) => {
              const active = index / WAVEFORM.length <= progress;
              return (
                <span
                  key={index}
                  className={`wave-bar ${active ? "wave-bar-active" : ""} ${playing ? "wave-bar-live" : ""}`}
                  style={{ height: `${Math.round(peak * 100)}%` }}
                />
              );
            })}
          </div>

          <label className="mt-2 block">
            <span className="sr-only">Tiến trình lời chúc</span>
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(progress * 1000)}
              disabled={!started}
              onChange={(event) => onSeek(Number(event.target.value) / 1000)}
              className="audio-range"
            />
          </label>
        </div>

        <button
          type="button"
          className="audio-mute"
          onClick={onToggleMute}
          disabled={!started}
          aria-label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
        >
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </button>
      </div>
      {!started ? (
        <p className="mt-3 text-center text-xs text-ivory/55">
          Nhấn Bắt đầu trải nghiệm để nghe lời chúc.
        </p>
      ) : null}
    </div>
  );
}
