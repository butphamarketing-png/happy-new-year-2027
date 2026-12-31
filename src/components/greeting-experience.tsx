"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  Gift,
  Mail,
  MapPin,
  Phone,
  Share2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Countdown } from "@/components/countdown";
import { Fireworks } from "@/components/fireworks";
import {
  BRAND,
  TONE_OPTIONS,
  WISHES_2027,
  buildGreeting,
  recipientLabel,
  sanitizeName,
  type GreetingTone,
} from "@/lib/greeting";

export function GreetingExperience() {
  const searchParams = useSearchParams();
  const initialName = sanitizeName(searchParams.get("ten"));
  const initialTone: GreetingTone =
    searchParams.get("giong") === "than-mat" ? "than-mat" : "trang-trong";

  const [opened, setOpened] = useState(Boolean(initialName));
  const [name, setName] = useState(initialName);
  const [draftName, setDraftName] = useState(initialName);
  const [tone, setTone] = useState<GreetingTone>(initialTone);
  const [copied, setCopied] = useState<"loi-chuc" | "lien-ket" | null>(null);
  const [burst, setBurst] = useState(initialName ? 1 : 0);
  const fireworks = burst > 0;

  const greeting = useMemo(() => buildGreeting(name, tone), [name, tone]);
  const salutation = recipientLabel(name, tone);

  const launchFireworks = useCallback(() => {
    setBurst((current) => current + 1);
  }, []);

  useEffect(() => {
    if (burst === 0) return;
    const timeout = window.setTimeout(() => setBurst(0), 9000);
    return () => window.clearTimeout(timeout);
  }, [burst]);

  const applyPersonalization = () => {
    const clean = sanitizeName(draftName);
    setName(clean);
    const params = new URLSearchParams();
    if (clean) params.set("ten", clean);
    if (tone === "than-mat") params.set("giong", "than-mat");
    const query = params.toString();
    const nextUrl = query ? `/?${query}` : "/";
    window.history.replaceState(null, "", nextUrl);
  };

  const copyText = async (value: string, kind: "loi-chuc" | "lien-ket") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2200);
    } catch {
      setCopied(null);
    }
  };

  const shareLink = () => {
    const params = new URLSearchParams();
    if (name) params.set("ten", name);
    if (tone === "than-mat") params.set("giong", "than-mat");
    const query = params.toString();
    return `${window.location.origin}${query ? `/?${query}` : "/"}`;
  };

  if (!opened) {
    return (
      <div className="relative flex min-h-dvh flex-col overflow-hidden">
        <FestiveBackdrop />
        <main className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-5 py-12 text-center">
          <BrandLockup />
          <div className="envelope mt-10 w-full max-w-sm">
            <div className="envelope-flap" />
            <div className="relative z-10 px-6 pt-16 pb-8">
              <p className="text-xs tracking-[0.28em] text-gold uppercase">
                Thiệp chúc Tết Tây
              </p>
              <h1 className="font-heading mt-3 text-4xl leading-tight text-white sm:text-5xl">
                Chúc mừng
                <span className="block text-gold">năm mới 2027</span>
              </h1>
              <p className="mt-4 text-sm leading-6 text-violet-100/80">
                Bứt Phá Marketing gửi lời cảm ơn và lời chúc năm mới đến Quý
                khách hàng đã đồng hành trong năm 2026.
              </p>
              <Button
                size="lg"
                className="mt-7 h-11 w-full bg-gold text-ink hover:bg-gold/90"
                onClick={() => {
                  setOpened(true);
                  launchFireworks();
                }}
              >
                <Gift data-icon="inline-start" />
                Mở thiệp chúc
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <FestiveBackdrop />
      <Fireworks active={fireworks} />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <BrandLockup compact />
        <Badge className="border-gold/30 bg-gold/15 text-gold">
          Tết Tây 2027
        </Badge>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 pb-16">
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs tracking-[0.28em] text-gold uppercase">
              Happy New Year
            </p>
            <h1 className="font-heading mt-3 text-4xl leading-[1.1] text-white sm:text-6xl">
              Chúc mừng năm mới
              <span className="mt-1 block text-gold">2027</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-violet-100/85 sm:text-lg">
              {tone === "than-mat"
                ? `${salutation}. Cảm ơn anh/chị đã tin tưởng Bứt Phá Marketing. Năm mới, chúng tôi tiếp tục đồng hành để doanh nghiệp tăng khách, vững thương hiệu và đo được kết quả.`
                : `${salutation}. Cảm ơn Quý vị đã tin tưởng Bứt Phá Marketing. Năm mới, chúng tôi tiếp tục đồng hành để doanh nghiệp tăng khách, vững thương hiệu và đo được kết quả.`}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="h-11 bg-gold px-4 text-ink hover:bg-gold/90"
                onClick={launchFireworks}
              >
                <Sparkles data-icon="inline-start" />
                Bắn pháo hoa
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border-white/15 bg-white/5 px-4 text-white hover:bg-white/10 hover:text-white"
                onClick={() => copyText(greeting, "loi-chuc")}
              >
                {copied === "loi-chuc" ? (
                  <Check data-icon="inline-start" />
                ) : (
                  <Copy data-icon="inline-start" />
                )}
                {copied === "loi-chuc" ? "Đã sao chép" : "Sao chép lời chúc"}
              </Button>
            </div>
          </div>
          <Card className="border-0 bg-white/6 text-white ring-white/10">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-white">
                Khoảnh khắc giao thừa
              </CardTitle>
              <CardDescription className="text-violet-100/70">
                Giờ Việt Nam · ICT
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Countdown onArrive={launchFireworks} />
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="border-0 bg-white/6 text-white ring-white/10">
            <CardHeader>
              <CardTitle className="font-heading text-xl text-white">
                Cá nhân hóa thiệp
              </CardTitle>
              <CardDescription className="text-violet-100/70">
                Nhập tên khách hàng hoặc doanh nghiệp để tạo lời chúc riêng, rồi
                gửi link đã gắn tên.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ten-khach" className="text-violet-50">
                  Tên khách hàng / doanh nghiệp
                </Label>
                <Input
                  id="ten-khach"
                  value={draftName}
                  maxLength={80}
                  placeholder="Ví dụ: Nha Khoa Đăng Khoa"
                  className="h-11 border-white/15 bg-white/5 text-white placeholder:text-violet-200/40"
                  onChange={(event) => setDraftName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") applyPersonalization();
                  }}
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-violet-50">Giọng lời chúc</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TONE_OPTIONS.map((option) => {
                    const selected = tone === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTone(option.id)}
                        className={`rounded-xl border px-3 py-3 text-left whitespace-normal transition ${
                          selected
                            ? "border-gold/50 bg-gold/10"
                            : "border-white/10 bg-white/4 hover:bg-white/8"
                        }`}
                      >
                        <div className="text-sm font-medium text-white">
                          {option.label}
                        </div>
                        <div className="mt-1 text-xs text-violet-100/65">
                          {option.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <Button
                size="lg"
                className="h-11 w-full bg-violet-500 text-white hover:bg-violet-400"
                onClick={applyPersonalization}
              >
                Cập nhật thiệp
              </Button>
              {draftName.trim() && sanitizeName(draftName) !== name ? (
                <p className="text-xs text-gold/90">
                  Bấm “Cập nhật thiệp” để gắn tên vào lời chúc.
                </p>
              ) : null}
              {!name ? (
                <p className="text-xs text-violet-100/60">
                  {tone === "than-mat"
                    ? "Chưa nhập tên — thiệp đang dùng lời chúc chung, gọi anh/chị."
                    : "Chưa nhập tên — thiệp đang dùng lời chúc chung cho Quý khách hàng."}
                </p>
              ) : null}
            </CardContent>
          </Card>

          <Card
            id="thiep-chuc"
            className="greeting-card border-0 bg-[#16122a]/90 text-white ring-gold/25"
          >
            <CardHeader className="border-b border-white/8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs tracking-[0.24em] text-gold uppercase">
                    Thiệp chúc
                  </p>
                  <CardTitle className="font-heading mt-2 text-2xl text-white">
                    {salutation}
                  </CardTitle>
                </div>
                <Image
                  src="/logo.png"
                  alt="Logo Bứt Phá Marketing"
                  width={56}
                  height={56}
                  className="size-14 object-contain"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <Textarea
                readOnly
                value={greeting}
                className="min-h-64 resize-none border-white/10 bg-black/20 text-[15px] leading-7 text-violet-50"
              />
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  size="lg"
                  className="h-11 flex-1 bg-gold text-ink hover:bg-gold/90"
                  onClick={() => copyText(greeting, "loi-chuc")}
                >
                  {copied === "loi-chuc" ? (
                    <Check data-icon="inline-start" />
                  ) : (
                    <Copy data-icon="inline-start" />
                  )}
                  {copied === "loi-chuc" ? "Đã sao chép lời chúc" : "Sao chép lời chúc"}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 flex-1 border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  onClick={() => copyText(shareLink(), "lien-ket")}
                >
                  {copied === "lien-ket" ? (
                    <Check data-icon="inline-start" />
                  ) : (
                    <Share2 data-icon="inline-start" />
                  )}
                  {copied === "lien-ket" ? "Đã sao chép link" : "Sao chép link thiệp"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <div className="mb-5">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Lời chúc năm mới
            </p>
            <h2 className="font-heading mt-2 text-3xl text-white">
              Bứt phá cùng Quý khách trong 2027
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {WISHES_2027.map((wish) => (
              <Card
                key={wish.title}
                className="border-0 bg-white/6 text-white ring-white/10"
              >
                <CardHeader>
                  <CardTitle className="text-lg text-white">{wish.title}</CardTitle>
                  <CardDescription className="text-sm leading-6 text-violet-100/75">
                    {wish.body}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 sm:grid-cols-3 sm:p-7">
          <a
            href={`tel:${BRAND.hotline}`}
            className="flex items-start gap-3 rounded-2xl p-2 transition hover:bg-white/5"
          >
            <Phone className="mt-0.5 size-5 text-gold" />
            <span>
              <span className="block text-xs tracking-[0.16em] text-violet-200/70 uppercase">
                Hotline
              </span>
              <span className="mt-1 block text-white">{BRAND.hotlineDisplay}</span>
            </span>
          </a>
          <a
            href={BRAND.zalo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-2xl p-2 transition hover:bg-white/5"
          >
            <Sparkles className="mt-0.5 size-5 text-gold" />
            <span>
              <span className="block text-xs tracking-[0.16em] text-violet-200/70 uppercase">
                Zalo
              </span>
              <span className="mt-1 block text-white">Chat tư vấn online</span>
            </span>
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-start gap-3 rounded-2xl p-2 transition hover:bg-white/5"
          >
            <Mail className="mt-0.5 size-5 text-gold" />
            <span>
              <span className="block text-xs tracking-[0.16em] text-violet-200/70 uppercase">
                Email
              </span>
              <span className="mt-1 block break-all text-white">{BRAND.email}</span>
            </span>
          </a>
          <p className="flex items-start gap-3 px-2 text-sm text-violet-100/70 sm:col-span-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            {BRAND.address} · {BRAND.hours}
          </p>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/8 px-5 py-6 text-center text-sm text-violet-100/60">
        © 2027 {BRAND.name} · Kết nối thương hiệu — Tăng trưởng bền vững
      </footer>
    </div>
  );
}

function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "" : "flex-col"}`}>
      <Image
        src="/logo.png"
        alt="Logo Bứt Phá Marketing"
        width={compact ? 44 : 88}
        height={compact ? 44 : 88}
        className={compact ? "size-11 object-contain" : "size-[5.5rem] object-contain"}
        preload={!compact ? true : undefined}
      />
      <div className={compact ? "text-left" : "text-center"}>
        <p className="text-sm font-semibold tracking-[0.18em] text-white uppercase">
          {BRAND.name}
        </p>
        <p className="mt-1 text-xs text-violet-200/70">{BRAND.tagline}</p>
      </div>
    </div>
  );
}

function FestiveBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,124,246,0.28),_transparent_42%),radial-gradient(circle_at_80%_20%,_rgba(232,200,114,0.16),_transparent_28%),linear-gradient(180deg,#08090c_0%,#120e28_48%,#08090c_100%)]" />
      <div className="stars absolute inset-0 opacity-70" />
    </div>
  );
}

export function GreetingFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#08090c] text-violet-100">
      Đang mở thiệp chúc năm mới…
    </div>
  );
}
