import { useScrollReveal } from "../hooks/useScrollReveal";
import SplitText from "./SplitText";

const SUMMARY = [
  {
    label: "Achievements",
    items: [
      "Bronze Medal, IIC Startup Contest (2023)",
      "Supervised ML certification — DeepLearning.AI &amp; Stanford (Coursera, Nov 2025)",
      "Tata GenAI Simulation (Forage)",
    ],
  },
  {
    label: "Leadership",
    items: [
      "Core Member, Innovation &amp; Incubation Council (IIC) — planned and ran Ignite (technical) and Mosaic (cultural) fests",
    ],
  },
  {
    label: "Certifications",
    items: [
      "C, Python &amp; Java with OOP principles",
    ],
  },
];

export default function Resume() {
  const summaryRef = useScrollReveal();
  const actionsRef = useScrollReveal();
  const embedRef = useScrollReveal();

  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
      <div className="container">
        <div className="section-header">
          <span className="section__eyebrow">Resume</span>
          <SplitText
            as="h2"
            id="resume-heading"
            className="section__heading"
            baseDelay={0.1}
            staggerDelay={0.06}
          >
            The full picture
          </SplitText>
          <p className="section__intro">
            On-page summary below, or grab the exact ATS-formatted PDF.
          </p>
        </div>

        <div className="resume-summary reveal" ref={summaryRef}>
          {SUMMARY.map((item) => (
            <div className="about-fact" key={item.label}>
              <span className="about-fact__label">{item.label}</span>
              <ul className="about-fact__list">
                {item.items.map((i, idx) => (
                  <li key={idx} className="about-fact__list-item" dangerouslySetInnerHTML={{ __html: i }} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="resume-actions reveal" ref={actionsRef}>
          <a className="btn btn--primary" href="/resume/Nand_Kishor_Kumar_Resume.pdf" download>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download PDF
          </a>
          <a className="btn btn--secondary" href="/resume/Nand_Kishor_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            View Full Screen
          </a>
        </div>

        <div className="resume-embed-wrap reveal" ref={embedRef}>
          <iframe
            src="/resume/Nand_Kishor_Kumar_Resume.pdf"
            title="Nand Kishor Kumar — Resume"
            className="resume-embed"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
