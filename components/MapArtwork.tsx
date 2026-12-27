"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type MapArtworkProps = {
  variant: "hero" | "ecosystem";
  videoSrc?: string;
  posterSrc?: string;
};

const africaPath = "M189 27 233 16l33 21 25-7 25 31 29 13 7 39 33 24-9 37 18 24-21 27-16 41-39 20-22 42-28-4-18-38-28-26-15-44-27-16-17-37-38-18-13-34-29-23 8-28 29-12 9-32 26-16z";

const hubs = [
  [90, 125], [155, 146], [205, 173], [246, 142], [272, 190], [302, 128], [330, 168], [355, 205], [375, 248], [260, 230], [224, 270],
] as const;

export function MapArtwork({ variant, videoSrc, posterSrc }: MapArtworkProps) {
  const isHero = variant === "hero";
  const css: CSSProperties = { opacity: isHero ? 1 : 0.92 };
  const svgRef = useRef<SVGSVGElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(
    () => typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!isHero || !videoSrc) return;
    const element = svgRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isHero, videoSrc]);

  useEffect(() => {
    if (!isHero || !videoSrc) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setMotionAllowed(!preference.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, [isHero, videoSrc]);

  const showVideo = isHero && Boolean(videoSrc) && isVisible && motionAllowed;

  return (
    <div className={`map-art-wrap map-art-wrap--${variant}`} aria-hidden="true">
      <svg
        ref={svgRef}
        aria-hidden="true"
        className={`map-art map-art--${variant}`}
        viewBox="0 0 500 340"
        preserveAspectRatio="xMidYMid meet"
        style={css}
      >
        <defs>
          <pattern id={`map-dots-${variant}`} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.15" className="map-dot" />
          </pattern>
          <clipPath id={`africa-${variant}`}>
            <path d={africaPath} />
          </clipPath>
          <clipPath id={`africa-mask-${variant}`} clipPathUnits="objectBoundingBox">
            <path d={africaPath} transform="scale(0.002 0.0029411765)" />
          </clipPath>
          <linearGradient id={`map-glow-${variant}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#00a676" stopOpacity=".2" />
            <stop offset="1" stopColor="#3f6bbd" stopOpacity=".02" />
          </linearGradient>
        </defs>
        <circle cx="274" cy="158" r="145" className="map-orbit" />
        <circle cx="274" cy="158" r="113" className="map-orbit map-orbit--second" />
        <path
          d={africaPath}
          fill={`url(#map-glow-${variant})`}
          className="map-land"
        />
        <rect x="0" y="0" width="500" height="340" fill={`url(#map-dots-${variant})`} clipPath={`url(#africa-${variant})`} />
        <g className="map-routes">
          <path d="M90 125 Q142 106 205 173 T302 128 T375 248" />
          <path d="M155 146 Q211 124 246 142 T330 168 Q359 198 375 248" />
          <path d="M205 173 Q220 220 260 230 T355 205" />
          <path d="M90 125 Q184 59 302 128" />
          <path d="M224 270 Q262 236 272 190 T330 168" />
        </g>
        <g className="map-hubs">
          {hubs.map(([cx, cy], index) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={index % 3 === 0 ? 4 : 3} />
          ))}
        </g>
        <path className="map-globe-link" d="M359 97 Q420 44 474 75M378 162 Q441 160 486 129" />
      </svg>
      {showVideo && (
        <div className="map-video-wrap">
          <video autoPlay muted loop playsInline preload="none" poster={posterSrc} tabIndex={-1}>
            <source src={videoSrc} />
          </video>
        </div>
      )}
    </div>
  );
}
