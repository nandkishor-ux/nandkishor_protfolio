import { useState, useEffect } from "react";
import { fetchWithCache } from "../utils/dataCache";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

function ProjectCard({ project }) {
  const detailUrl = `/?project=${encodeURIComponent(project.id)}`;
  const visual = {
    neuroroute: ["LLM", "R", "ML"],
    "legal-rag": ["RAG", "§", "KG"],
    netguard: ["ML", "✓", "API"]
  }[project.id];
  return (
    <TiltCard as="article" className={`card card--project${project.featured ? " card--featured" : ""}`}>
      {visual && <div className={"project-visual project-visual--" + project.id} aria-hidden="true">
        <div className="project-visual__floor" />
        <div className="project-visual__node project-visual__node--left">{visual[0]}</div>
        <div className="project-visual__core">{visual[1]}</div>
        <div className="project-visual__node project-visual__node--right">{visual[2]}</div>
      </div>}
      <header className="card__header">
        <h3 className="card__title"><a href={detailUrl}>{project.title}</a></h3>
        {project.featured && <span className="badge badge--primary">Featured</span>}
      </header>
      <p className="card__summary">{project.summary}</p>
      <div className="card__metrics">
        {project.metrics.map((metric) => <div className="card__metric" key={metric}>{metric}</div>)}
      </div>
      <div className="card__tags">
        {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
      </div>
      <footer className="card__links">
        <a className="btn btn--primary btn--sm" href={detailUrl}>Case study</a>
        {project.links.demo && <a className="btn btn--secondary btn--sm" href={project.links.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
        <a className="btn btn--secondary btn--sm" href={project.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </footer>
    </TiltCard>
  );
}

export default function Projects({ limit }) {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    fetchWithCache("/data/projects.json")
      .then(data => { if (active) { setProjects(data); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [retry]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section__eyebrow">Projects</span>
          <SplitText as="h2" id="projects-heading" className="section__heading">Selected engineering work</SplitText>
          <p className="section__intro">Adaptive LLM inference, retrieval-augmented generation, and machine learning systems with reproducible evaluations.</p>
        </div>
        {error ? <div role="status">
          <p>Projects could not load. <a href="https://github.com/nandkishor-ux">Browse my GitHub instead</a>.</p>
          <button className="btn btn--secondary" onClick={() => { setError(false); setRetry(n => n + 1); }}>Retry</button>
        </div> : <div className="projects-grid" aria-busy={!projects}>
          {projects
            ? projects.slice(0, limit || projects.length).map(project => <ProjectCard key={project.id} project={project} />)
            : Array.from({ length: 3 }).map((_, i) => <div className="card" key={i} aria-hidden="true"><div className="skeleton skeleton--heading"/><div className="skeleton skeleton--text"/></div>)}
        </div>}
        {projects && limit && projects.length > limit && <div className="project-more">
          <a href="/?section=projects" className="btn btn--secondary">View all {projects.length} projects</a>
        </div>}
      </div>
    </section>
  );
}
