export default function Hero() {
  return (
    <section className="lab-hero" id="intro" aria-labelledby="intro-heading">
      <div className="lab-intro-profile">
        <img src="/images/profile.jpg" alt="Nand Kishor Kumar" fetchPriority="high" decoding="async" />
        <div><span className="lab-available"><i aria-hidden="true" /> Open to opportunities</span><p>Greater Noida, India · Class of 2027</p></div>
      </div>
      <div className="lab-hero-main">
        <p className="lab-kicker">Applied AI &amp; LLM engineering</p>
        <h1 id="intro-heading">Nand Kishor<br />Kumar<span>.</span></h1>
        <p className="lab-hero-lead">I build AI systems that <strong>work beyond the notebook.</strong></p>
        <p>Adaptive inference, agentic RAG, evaluated machine learning and deployed interfaces.</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#projects">Explore projects <span aria-hidden="true">↗</span></a>
          <a className="btn btn--secondary" href="/resume/Nand_Kishor_Kumar_Resume.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="lab-hero-footer"><span>B.Tech CSE (AI/ML) · IILM University</span><a href="#projects">Scroll to explore <span aria-hidden="true">↓</span></a></div>
    </section>
  );
}
