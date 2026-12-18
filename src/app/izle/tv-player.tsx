"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "tv_player_last_src";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(rem)}` : `${pad(m)}:${pad(rem)}`;
}

export function TvPlayer() {
  const searchParams = useSearchParams();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const paramSrc = (searchParams.get("src") || searchParams.get("v") || "").trim();
  const paramTitle = (searchParams.get("title") || "Özel TV Oynatıcı").trim();

  const [src, setSrc] = useState<string>(paramSrc);
  const [inputUrl, setInputUrl] = useState<string>(paramSrc);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (paramSrc) {
      setSrc(paramSrc);
      setInputUrl(paramSrc);
      try {
        localStorage.setItem(STORAGE_KEY, paramSrc);
      } catch {
        // ignore storage restrictions
      }
      return;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || "";
      if (saved) {
        setSrc(saved);
        setInputUrl(saved);
      }
    } catch {
      // ignore
    }
  }, [paramSrc]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const seekBy = (delta: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(v.duration || Infinity, v.currentTime + delta));
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current || videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement instanceof HTMLInputElement) return;
      if (e.key === " " || e.key === "k" || e.key === "K") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "ArrowLeft" || e.key === "j" || e.key === "J") {
        e.preventDefault();
        seekBy(-10);
      } else if (e.key === "ArrowRight" || e.key === "l" || e.key === "L") {
        e.preventDefault();
        seekBy(10);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        toggleMute();
      } else if (e.key === "ArrowUp") {
        const v = videoRef.current;
        if (v) {
          e.preventDefault();
          v.volume = Math.min(1, v.volume + 0.1);
        }
      } else if (e.key === "ArrowDown") {
        const v = videoRef.current;
        if (v) {
          e.preventDefault();
          v.volume = Math.max(0, v.volume - 0.1);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLoadUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputUrl.trim();
    if (!trimmed) return;
    setErrorMsg(null);
    setSrc(trimmed);
    try {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // ignore
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950 text-zinc-100 select-none"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 bg-zinc-950/90 px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30">
            TV MODU
          </span>
          <h1 className="truncate text-base sm:text-lg font-semibold text-white">{paramTitle}</h1>
        </div>

        <form onSubmit={handleLoadUrl} className="flex flex-1 max-w-2xl items-center gap-2">
          <a
            href="http://192.168.1.5:8787/?play=Recep_Ivedik_8_TV.mp4"
            className="shrink-0 rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-bold text-zinc-950 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          >
            Recep İvedik 8 (Ev TV Aç)
          </a>
          <input
            type="url"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="https://... veya ev sunucusu"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
          >
            Aç
          </button>
        </form>
      </div>

      {/* Video Stage */}
      <div className="relative flex-1 flex items-center justify-center bg-black overflow-hidden">
        {src ? (
          <video
            ref={videoRef}
            src={src}
            controls
            playsInline
            preload="metadata"
            crossOrigin="anonymous"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration || 0);
              setErrorMsg(null);
            }}
            onError={() =>
              setErrorMsg(
                "Video yüklenemedi. Bilgisayardaki yayın/tünel penceresinin açık olduğundan ve HTTPS bağlantısının aktif olduğundan emin ol."
              )
            }
            className="h-full w-full max-h-full object-contain"
          />
        ) : (
          <div className="max-w-md px-6 text-center space-y-2">
            <p className="text-lg font-medium text-zinc-200">Yayın URL&apos;si bekleniyor</p>
            <p className="text-sm text-zinc-400">
              Yukarıdaki kutuya tünel HTTPS video bağlantısını yapıştırıp <strong>Aç</strong> butonuna bas.
            </p>
          </div>
        )}

        {errorMsg && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 max-w-lg rounded-xl border border-red-500/40 bg-red-950/90 px-4 py-3 text-sm text-red-200">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Large TV-Remote Friendly Controls */}
      <div className="border-t border-zinc-800/80 bg-zinc-950/95 px-4 py-3 space-y-2">
        <div
          className="h-2 w-full cursor-pointer rounded-full bg-zinc-800 overflow-hidden"
          onClick={(e) => {
            const v = videoRef.current;
            if (!v || !duration) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            v.currentTime = ratio * duration;
          }}
        >
          <div className="h-full bg-amber-400 transition-all" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => seekBy(-10)}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <RotateCcw className="h-4 w-4" /> -10sn
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Duraklat" : "Oynat"}
            </button>
            <button
              type="button"
              onClick={() => seekBy(10)}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              +10sn <RotateCw className="h-4 w-4" />
            </button>
            <span className="ml-2 text-xs sm:text-sm font-mono text-zinc-400">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-xl border border-zinc-700 bg-zinc-900 p-2.5 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Ses"
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              Tam Ekran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
