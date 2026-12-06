"use client";

import { useEffect, useRef, useState } from "react";
import { trackEngagement } from "../../integrations/meta-pixel.mjs";
import styles from "./ProductFilm.module.css";

export default function ProductFilm() {
  const watched = useRef(0);
  const previousTime = useRef(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const pausedByViewer = useRef(false);
  const reducedMotion = useRef(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = preference.matches;
    const syncPlayback = () => {
      if (visible.current && !document.hidden && !reducedMotion.current && !pausedByViewer.current) {
        void video.play().catch(() => { /* Native controls remain available when autoplay is blocked. */ });
      } else {
        video.pause();
      }
    };
    const onPreference = () => {
      reducedMotion.current = preference.matches;
      syncPlayback();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting && entry.intersectionRatio >= 0.3;
      syncPlayback();
    }, { threshold: [0, 0.3] });
    observer.observe(video);
    preference.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return <section id="film" className={styles.section} aria-labelledby="film-title">
    <div className={styles.heading}>
      <div><p className={styles.eyebrow}>THE LINKD FILM</p><h2 id="film-title">Your whole store.<br />See it come together.</h2></div>
      <p id="film-description">Know your clients. Keep the conversation going. Follow every repair from intake to pickup. Take a closer look at a day with Linkd.</p>
    </div>
    <div className={styles.frame}>
      <video ref={videoRef} width={1920} height={1080} playsInline muted={muted} loop controls preload="none"
        poster="/assets/video/linkd-trailer-v5-demo-poster.webp" aria-label="Linkd product tour" aria-describedby="film-description"
        onPlay={() => { pausedByViewer.current = false; previousTime.current = videoRef.current?.currentTime ?? 0; }}
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (!video) return;
          const delta = video.currentTime - previousTime.current;
          previousTime.current = video.currentTime;
          if (visible.current && !document.hidden && !video.paused && delta > 0 && delta < 2) {
            watched.current += delta;
            trackEngagement("LinkdVideoStart");
            if (watched.current >= 15) trackEngagement("LinkdVideo15Seconds");
          }
        }}
        onPause={() => {
          if (visible.current && !document.hidden && !reducedMotion.current) pausedByViewer.current = true;
        }}
        onVolumeChange={() => setMuted(videoRef.current?.muted ?? true)}>
        <source src="/assets/video/linkd-trailer-v5-demo-1280.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/assets/video/linkd-trailer-v5-demo-1920.mp4" type="video/mp4" />
        <a href="/assets/video/linkd-trailer-v5-demo-1920.mp4">Watch the Linkd product tour</a>
      </video>
    </div>

  </section>;
}
