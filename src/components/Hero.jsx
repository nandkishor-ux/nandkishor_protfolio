export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          
            <h1 className="hero__name hero__name--gradient">
              Nand Kishor Kumar
            </h1>
          

          
            <p className="hero__tagline">
              Applied AI &amp; LLM engineering — building adaptive inference, agentic RAG, and evaluated machine learning systems.
            </p>
          

          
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
          

          
            <p className="hero__subline">
              B.Tech CSE (AI/ML), IILM University · Class of 2027 · Open to AI internships and graduate roles
            </p>
          
        </div>

        <div className="hero__visual">
          <div className="hero__image-wrapper">
            <div className="hero__image-glow" aria-hidden="true" />
            <div className="hero__image-placeholder">
              <img src="/images/profile.jpg" alt="Nand Kishor Kumar" fetchPriority="high" decoding="async" />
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
