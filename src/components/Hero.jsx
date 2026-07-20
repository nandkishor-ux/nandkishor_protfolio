import { useEffect, useState, useRef } from "react";

function FadeUp({ children, delay = 0, duration = 1.2 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity ${duration}s cubic-bezier(0.16,1,0.3,1), transform ${duration}s cubic-bezier(0.16,1,0.3,1)`,
      }}
    >
      {children}
    </div>
  );
}

function Fade({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <FadeUp delay={0.2}>
            <h1 className="hero__name hero__name--gradient">
              Nand Kishor Kumar
            </h1>
          </FadeUp>

          <FadeUp delay={0.8}>
            <p className="hero__tagline">
              AI/ML engineer in the making — building models, tools, and products that reason and reply.
            </p>
          </FadeUp>

          <FadeUp delay={1.1}>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#projects">
                View Projects
              </a>
              <a className="btn btn--ghost" href="/resume/Nand_Kishor_Kumar_Resume.pdf" download>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Resume
              </a>
            </div>
          </FadeUp>

          <Fade delay={1.4}>
            <p className="hero__subline">
              B.Tech CSE (AI/ML), IILM University · Class of 2027
            </p>
          </Fade>
        </div>

        <div className="hero__visual">
          <div className="hero__image-wrapper">
            <div className="hero__image-glow" aria-hidden="true" />
            <div className="hero__image-placeholder">
              <img src="/images/profile.jpg" alt="Nand Kishor Kumar" />
            </div>
          </div>
          <div className="hero__scroll-indicator">
            <span className="hero__scroll-label">Scroll</span>
            <div className="hero__scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
