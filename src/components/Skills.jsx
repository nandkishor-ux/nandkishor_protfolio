import { useState, useEffect } from "react";
import { useStaggerReveal } from "../hooks/useStaggerReveal";
import { fetchWithCache } from "../utils/dataCache";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

export default function Skills() {
  const [groups, setGroups] = useState(null);
  const [error, setError] = useState(false);
  const gridRef = useStaggerReveal();

  useEffect(() => {
    fetchWithCache("/data/skills.json")
      .then(setGroups)
      .catch(() => setError(true));
  }, []);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section__eyebrow">Skills</span>
          <SplitText
            as="h2"
            id="skills-heading"
            className="section__heading"
            baseDelay={0.1}
            staggerDelay={0.06}
          >
            Tools I reach for
          </SplitText>
          <p className="section__intro">
            The tools I use to build, evaluate and deploy AI systems, from retrieval and NLP to APIs and data.
          </p>
        </div>

        <div className="skills-groups stagger-children" ref={gridRef}>
          {error ? <p role="status">Skills could not load. <a href="https://github.com/nandkishor-ux">Explore my GitHub projects.</a></p> : groups
            ? Object.entries(groups).map(([group, items]) => (
                <TiltCard className="skills-group" key={group}>
                  <h3 className="skills-group__title">{group}</h3>
                  <div className="tag-grid">
                    {items.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              ))
            : Array.from({ length: 4 }).map((_, i) => (
                <div className="skills-group" key={i}>
                  <div className="skeleton skeleton--heading" />
                  <div className="tag-grid" style={{ gap: 8 }}>
                    {Array.from({ length: 3 }).map((_, j) => (
                      <div key={j} className="skeleton skeleton--text" style={{ width: 80, display: "inline-block" }} />
                    ))}
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
