import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

const FACTS = [
  { label: "Education", value: "B.Tech CSE (AI/ML), IILM University — 2023–2027" },
  { label: "Location", value: "Greater Noida, India" },
  { label: "Focus", value: "NLP, transformer-based models, applied ML" },
  { label: "Looking for", value: "AI/ML &amp; Python dev internships" },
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
            Currently building applied ML &amp; NLP tools
          </SplitText>
        </div>

        <div className="about-grid mt-8">
          <div>
            <p style={{ marginBottom: "var(--space-4)" }}>
              I&apos;m a B.Tech CSE (AI/ML) student at IILM University, focused on
              classical supervised algorithms, neural networks, and
              transformer-based language models. My recent work centers on
              end-to-end NLP pipelines — from raw data to a deployed,
              interactive application — and I&apos;m looking for AI/ML or Python
              development internships where I can keep shipping that kind of
              work.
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
                <span
                  className="about-fact__value"
                  dangerouslySetInnerHTML={{ __html: fact.value }}
                />
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
