import { useRef } from "react";

export default function HeroVideo({ src, poster }) {
  const videoRef = useRef();

  return (
    <div className="hero-video" aria-hidden="true">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="hero-video__source"
      />
      <div className="hero-video__overlay" />
    </div>
  );
}
