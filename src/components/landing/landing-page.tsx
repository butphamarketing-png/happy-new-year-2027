"use client";

import Image from "next/image";
import {
  Coins,
  Heart,
  Rocket,
  Share2,
  Trophy,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/landing/audio-player";
import { ClosingSparkle } from "@/components/landing/closing-sparkle";
import { LuckyCard } from "@/components/landing/lucky-card";
import { OpeningFireworks } from "@/components/landing/opening-fireworks";
import { Reveal } from "@/components/landing/reveal";
import { AUDIO_SRC, BRAND, SHARE_TEXT, WISH_CARDS } from "@/lib/content";

const ICONS = {
  trophy: Trophy,
  coins: Coins,
  rocket: Rocket,
  heart: Heart,
} as const;

export function LandingPage() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const greetingStartedRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(32);
  const [parallax, setParallax] = useState(0);
  const [shareNote, setShareNote] = useState("");
  const [closingVisible, setClosingVisible] = useState(false);
  const [waitingForTap, setWaitingForTap] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const sync = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
      setPlaying(!audio.paused);
    };

    audio.addEventListener("timeupdate", sync);
    audio.addEventListener("loadedmetadata", sync);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    audio.addEventListener("ended", sync);
    return () => {
      audio.removeEventListener("timeupdate", sync);
      audio.removeEventListener("loadedmetadata", sync);
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
      audio.removeEventListener("ended", sync);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    const stopUnlock = () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    const beginGreeting = async () => {
      if (greetingStartedRef.current) return;
      try {
        audio.muted = false;
        await audio.play();
        if (cancelled) return;
        greetingStartedRef.current = true;
        stopUnlock();
        setStarted(true);
        setWaitingForTap(false);
      } catch {
        if (!cancelled) setWaitingForTap(true);
      }
    };

    function unlock() {
      void beginGreeting();
    }

    void beginGreeting();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);

    return () => {
      cancelled = true;
      stopUnlock();
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const onScroll = () => {
      setParallax(Math.min(window.scrollY * 0.12, 48));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = document.getElementById("ket-lai");
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setClosingVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      greetingStartedRef.current = true;
      setStarted(true);
      setWaitingForTap(false);
    } catch {
      setPlaying(false);
      setWaitingForTap(true);
    }
  };

  const startExperience = async () => {
    await playAudio();
    document.getElementById("loi-chuc")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await playAudio();
    } else {
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  const seek = (ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = ratio * audio.duration;
    setCurrentTime(audio.currentTime);
    greetingStartedRef.current = true;
    setStarted(true);
  };

  const shareGreeting = async () => {
    const payload = {
      title: "Chúc mừng năm mới 2027 | Bứt Phá Marketing",
      text: SHARE_TEXT,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(payload);
        setShareNote("Đã mở chia sẻ lời chúc.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${window.location.href}`);
      setShareNote("Đã sao chép lời chúc.");
    } catch {
      setShareNote("Không sao chép được. Hãy thử lại.");
    }
  };

  return (
    <div className="landing">
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" playsInline />

      <section className="hero relative isolate overflow-hidden">
        <div
          className="hero-skyline"
          style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
        >
          <Image
            src="/skyline.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="hero-overlay" />
        <OpeningFireworks />

        <header className="relative z-10 px-5 pt-8 pb-2 text-center sm:pt-10">
          <Image
            src="/logo.png"
            alt="Logo Bứt Phá Marketing"
            width={92}
            height={92}
            className="mx-auto size-[92px] object-contain"
            preload
          />
          <p className="mt-3 text-[13px] font-semibold tracking-[0.28em] text-ivory sm:text-sm">
            {BRAND.name}
          </p>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center justify-center px-5 py-12 text-center sm:py-16">
          <p className="text-xs tracking-[0.38em] text-champagne sm:text-sm">
            HAPPY NEW YEAR
          </p>
          <p className="year-mark mt-4 mb-5" aria-label="2027">
            {"2027".split("").map((digit, index) => (
              <span key={digit + index} style={{ animationDelay: `${index * 90}ms` }}>
                {digit}
              </span>
            ))}
          </p>
          <h1 className="text-xl font-semibold tracking-[0.16em] text-ivory sm:text-2xl">
            KHAI XUÂN RỰC RỠ
            <span className="mt-2 block">BỨT PHÁ THÀNH CÔNG</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-ivory/78 sm:text-base">
            Khởi đầu hành trình mới – lan tỏa những giá trị tốt đẹp –
            cùng nhau chinh phục những thành công rực rỡ.
          </p>
          <Button
            size="lg"
            className="cta-gold mt-8 h-12 min-w-[220px] px-7 text-sm tracking-[0.14em]"
            onClick={startExperience}
          >
            BẮT ĐẦU TRẢI NGHIỆM
          </Button>
          <p className="mt-4 min-h-5 text-sm text-champagne">
            {waitingForTap ? "Chạm vào trang để nghe lời chúc." : ""}
          </p>
        </div>
      </section>

      <section id="loi-chuc" className="section-shell">
        <Reveal>
          <AudioPlayer
            started={started}
            playing={playing}
            muted={muted}
            waitingForTap={waitingForTap}
            currentTime={currentTime}
            duration={duration}
            onTogglePlay={togglePlay}
            onToggleMute={toggleMute}
            onSeek={seek}
          />
        </Reveal>
      </section>

      <section className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="gold-rule" />
            <h2 className="mt-6 font-heading text-3xl text-champagne sm:text-4xl">
              TRÂN TRỌNG CẢM ƠN!
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="mt-6 text-sm leading-8 text-ivory/82 sm:text-base">
              Bứt Phá Marketing chân thành cảm ơn Quý khách hàng và Quý đối tác
              đã tin tưởng, lựa chọn và đồng hành cùng chúng tôi trong suốt
              chặng đường vừa qua.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <blockquote className="mt-6 text-base leading-8 text-champagne italic sm:text-lg">
              “Sự tin tưởng của Quý vị chính là động lực để chúng tôi không
              ngừng sáng tạo và bứt phá mỗi ngày.”
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-xl font-semibold tracking-[0.14em] text-ivory sm:text-2xl">
              NĂM MỚI – VẠN ĐIỀU KHỞI SẮC
            </h2>
            <p className="mt-3 text-sm text-ivory/68">
              Bốn lời chúc chân thành dành tặng Quý khách hàng và đối tác.
            </p>
          </div>
        </Reveal>
        <div className="mx-auto mt-10 grid w-full max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WISH_CARDS.map((card, index) => {
            const Icon = ICONS[card.icon];
            return (
              <Reveal key={card.title} delay={index * 70}>
                <article className="wish-card">
                  <div className="wish-icon">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold tracking-[0.16em] text-champagne">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ivory/72">{card.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto grid w-full max-w-5xl items-start gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="text-xl font-semibold tracking-[0.16em] text-ivory">
                THẺ MAY MẮN
              </h2>
              <p className="mt-3 text-sm text-ivory/68">
                Cào để khám phá lời chúc bất ngờ!
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-6">
                <LuckyCard />
              </div>
            </Reveal>
          </div>

          <div id="ket-lai" className="closing-panel relative overflow-hidden">
            <ClosingSparkle active={closingVisible} />
            <div className="relative z-10">
              <Reveal>
                <h2 className="font-heading text-[1.45rem] leading-snug text-champagne sm:text-[2rem]">
                  <span className="block">CÙNG NHAU VIẾT TIẾP</span>
                  <span className="mt-1 block">NHỮNG THÀNH CÔNG MỚI!</span>
                </h2>
              </Reveal>
              <Reveal delay={90}>
                <p className="mt-5 text-sm leading-7 text-ivory/78">
                  Kính chúc Quý khách hàng và Quý đối tác một năm 2027:
                </p>
                <p className="mt-3 text-sm font-semibold tracking-[0.12em] text-ivory">
                  AN KHANG – THỊNH VƯỢNG – VẠN SỰ NHƯ Ý.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <Button
                  size="lg"
                  variant="outline"
                  className="cta-outline mt-8 h-12 px-6 tracking-[0.12em]"
                  onClick={shareGreeting}
                >
                  <Share2 data-icon="inline-start" />
                  CHIA SẺ LỜI CHÚC
                </Button>
                {shareNote ? (
                  <p className="mt-3 text-sm text-champagne">{shareNote}</p>
                ) : null}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 pt-6 pb-12 text-center">
        <Reveal>
          <Image
            src="/logo.png"
            alt="Logo Bứt Phá Marketing"
            width={72}
            height={72}
            className="mx-auto size-[72px] object-contain"
          />
          <p className="mt-3 text-[13px] font-semibold tracking-[0.28em] text-ivory">
            {BRAND.name}
          </p>
          <p className="mx-auto mt-2 max-w-xs text-xs leading-6 tracking-[0.12em] text-ivory/58 sm:max-w-none sm:tracking-[0.16em]">
            {BRAND.footerLine}
          </p>
        </Reveal>
      </footer>
    </div>
  );
}
