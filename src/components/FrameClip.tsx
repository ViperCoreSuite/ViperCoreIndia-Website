"use client";

import { useEffect, useRef, useState } from "react";

/* The moving half of <Frame>. One clip on the whole site (the billing slot);
 * see public/screenshots/README.md § Motion for why it is one and not five.
 *
 * Playback rules, all non-negotiable:
 * · autoplay is muted, looped, and only while the clip is on screen —
 *   an IntersectionObserver pauses it the moment it scrolls out of view.
 * · prefers-reduced-motion gets the poster and no autoplay. The control
 *   below still lets that reader start it deliberately; consent beats
 *   the preference, silence does not.
 * · the Pause/Play control is always rendered (WCAG 2.2.2). Before
 *   hydration only the poster shows, so nothing moves that JS can't stop. */

interface FrameClipProps {
  webm: string;
  mp4: string;
  poster: string;
  width: number;
  height: number;
  /** Spoken description of what the clip shows — the <img alt> equivalent. */
  label: string;
}

export function FrameClip({
  webm,
  mp4,
  poster,
  width,
  height,
  label,
}: FrameClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [inView, setInView] = useState(false);
  /* null = the reader hasn't touched the control; motion preference decides. */
  const [intent, setIntent] = useState<"play" | "pause" | null>(null);

  const shouldPlay =
    inView && intent !== "pause" && (intent === "play" || !reducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <div className="frame__clip">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        poster={poster}
        preload="metadata"
        width={width}
        height={height}
        aria-label={label}
      >
        {/* MP4 first. The VP9 WebM starts and then fails to decode on some
            Windows laptops (hardware VP9 decoder), leaving a frozen first
            frame; H.264 plays everywhere. WebM stays as the fallback. */}
        <source src={mp4} type="video/mp4" />
        <source src={webm} type="video/webm" />
      </video>
      <button
        type="button"
        className="frame__clip-toggle"
        onClick={() => setIntent(shouldPlay ? "pause" : "play")}
      >
        {shouldPlay ? "Pause" : "Play"}
      </button>
    </div>
  );
}
