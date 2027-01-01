"use client";

import { useEffect, useRef, useState } from "react";

type PortraitVideoCardProps = {
  src?: string;
  className?: string;
};

/**
 * Borderless 9:16 portrait video player:
 * - Plays automatically only while scrolled into view (IntersectionObserver)
 * - No outer card/frame border; subtle edge fade blends cleanly into #0b0b0b
 * - Minimalist sound toggle bar anchored at the top
 */
export function PortraitVideoCard({
  src = "/videos/hiqfluence-launch.mp4",
  className = "",
}: PortraitVideoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    const video = videoRef.current;
    if (!node || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().then(
            () => setIsPlaying(true),
            () => setIsPlaying(false),
          );
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[300px] overflow-hidden bg-[#0b0b0b] ${className}`}
    >
      {/* Top sound bar */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? "Turn sound on" : "Mute sound"}
        className="absolute inset-x-3 top-3 z-20 flex items-center justify-between rounded-full bg-black/55 px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white/95 backdrop-blur-md transition hover:bg-[#e3141c]"
      >
        <span className="inline-flex items-center gap-2">
          <span
            className={`size-1.5 rounded-full ${
              isPlaying ? "bg-[#e3141c]" : "bg-white/45"
            }`}
          />
          <span>{isMuted ? "Sound Off" : "Sound On"}</span>
        </span>

        {/* Animated sound level bars */}
        <span aria-hidden="true" className="flex h-3 items-end gap-[2.5px]">
          <span
            className={`w-[2px] rounded-full bg-white transition-all duration-300 ${
              !isMuted && isPlaying ? "h-2.5 animate-pulse" : "h-1 opacity-60"
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-white transition-all duration-200 ${
              !isMuted && isPlaying ? "h-3 animate-pulse" : "h-1.5 opacity-60"
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-white transition-all duration-300 ${
              !isMuted && isPlaying ? "h-2 animate-pulse" : "h-1 opacity-60"
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-white transition-all duration-150 ${
              !isMuted && isPlaying ? "h-3 animate-pulse" : "h-1.5 opacity-60"
            }`}
          />
        </span>
      </button>

      {/* Borderless native 9:16 video surface blending seamlessly into #0b0b0b */}
      <div className="relative aspect-[9/16] w-full bg-[#0b0b0b]">
        <video
          ref={videoRef}
          src={src}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
          className="block h-full w-full cursor-pointer object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_26px_12px_#0b0b0b]"
        />
      </div>
    </div>
  );
}
