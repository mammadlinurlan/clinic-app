"use client";
import { useEffect, useRef } from "react";
import videojs from "video.js";
import type Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";

export default function HeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);

  useEffect(() => {
    if (!containerRef.current || player.current) return;

    // Create the video element via JS so React never owns it.
    // This prevents React↔Video.js DOM ownership conflicts on navigation.
    const video = document.createElement("video");
    video.className = "video-js";
    video.playsInline = true;
    Object.assign(video.style, { width: "100%", height: "100%", objectFit: "cover" });

    const source = document.createElement("source");
    source.src = "/bg-video.mp4";
    source.type = "video/mp4";
    video.appendChild(source);
    containerRef.current.appendChild(video);

    player.current = videojs(video, {
      autoplay: true,
      muted: true,
      loop: true,
      controls: false,
      preload: "auto",
      fill: true,
    });

    return () => {
      player.current?.dispose();
      player.current = null;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}
    >
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
