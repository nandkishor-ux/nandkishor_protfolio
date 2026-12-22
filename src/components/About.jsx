import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

const FACTS = [
  { label: "Education", value: "B.Tech CSE (AI/ML), IILM University — 2023–2027" },
  { label: "Location", value: "Greater Noida, India" },
  { label: "Focus", value: "LLM systems, RAG, applied ML & evaluation" },
  { label: "Looking for", value: "Applied AI / ML internships & graduate roles" },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section__eyebrow">About</span>
          <SplitText
            as="h2"
            id="about-heading"
            className="section__heading"
            baseDelay={0.1}
            staggerDelay={0.06}
          >
            Building AI systems beyond the notebook
          </SplitText>
        </div>

        <div className="about-grid mt-8">
          <div>
            <p style={{ marginBottom: "var(--space-4)" }}>
              I&apos;m a B.Tech CSE (AI/ML) student at IILM University. I build practical AI systems: adaptive inference, document retrieval, model evaluation, and deployed applications. My recent work includes NeuroRoute, a complexity-aware LLM router, and a corrective RAG + GraphRAG legal document assistant. I enjoy measuring results, diagnosing failures and improving the system.
            </p>
            <p>
              As a Core Member of the Innovation &amp; Incubation Council (IIC) at
              IILM, I helped plan and run the college&apos;s major technical (Ignite)
              and cultural (Mosaic) fests — proof that the builder mindset
              extends past just the notebook.
            </p>
          </div>
          <div className="about-facts">
            {FACTS.map((fact) => (
              <TiltCard className="about-fact" key={fact.label}>
                <span className="about-fact__label">{fact.label}</span>
                <span className="about-fact__value">{fact.value}</span>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
