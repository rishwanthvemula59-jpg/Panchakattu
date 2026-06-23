"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import "./video-hero.css";

interface VideoHeroProps {
  videoSrc: string;
  videoSrcWebm?: string;
  posterSrc: string;
  overlay?: string;
  children?: ReactNode;
}

export default function VideoHero({
  videoSrc,
  videoSrcWebm,
  posterSrc,
  overlay,
  children,
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    // Enable video background by default on all devices (including mobile)
    // for a fully immersive premium experience.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    
    if (!prefersReducedMotion) {
      setShowVideo(true);
    }
  }, []);

  useEffect(() => {
    if (showVideo && videoRef.current) {
      // Programmatic force-mute to bypass React's defaultMuted rendering bug
      // which causes modern browsers (Chrome/Safari) to block autoplay.
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay was prevented by the browser: ", err);
      });
    }
  }, [showVideo]);

  return (
    <section className="video-hero">
      {showVideo ? (
        <video
          ref={videoRef}
          className="video-hero__media"
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
        >
          {videoSrcWebm && <source src={videoSrcWebm} type="video/webm" />}
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="video-hero__media video-hero__media--static"
          src={posterSrc}
          alt="Culinary background"
          aria-hidden="true"
        />
      )}

      <div
        className="video-hero__overlay"
        style={overlay ? { background: overlay } : undefined}
      />

      <div className="video-hero__content">
        {children}
      </div>
    </section>
  );
}
