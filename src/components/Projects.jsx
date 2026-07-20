import { useState, useEffect } from "react";
import { useStaggerReveal } from "../hooks/useStaggerReveal";
import { fetchWithCache } from "../utils/dataCache";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

const ICONS = {
  external: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </svg>
  ),
};

function ProjectCard({ project }) {
  const linksHTML = (
    <>
      {project.links.demo && (
        <a className="btn btn--secondary btn--sm" href={project.links.demo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
          {ICONS.external}
          Live Demo
        </a>
      )}
      {project.links.github && (
        <a className="btn btn--secondary btn--sm" href={project.links.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
          {ICONS.code}
          GitHub
        </a>
      )}
    </>
  );

  const tagsHTML = project.tags.map((t) => (
    <span className={`tag${t === project.tags[0] && project.featured ? " tag--accent" : ""}`} key={t}>
      {t}
    </span>
  ));

  const metricsHTML = project.metrics.map((m) => <div className="card__metric" key={m}>{m}</div>);

  if (project.featured) {
    return (
      <TiltCard
      as="article"
      className="card card--project card--featured"
      onClick={() => window.open(`/?project=${project.id}`, "_blank", "noopener")}
      style={{ cursor: "pointer" }}
    >
        <div className="card__body">
          <header className="card__header">
            <h3 className="card__title">{project.title}</h3>
            <span className="badge badge--primary">Featured</span>
          </header>
          <p className="card__summary">{project.summary}</p>
          {project.images && project.images[0] && (
            <div className="card__image-section">
              <img src={project.images[0]} alt={`${project.title} overview`} className="card__image" loading="lazy" />
            </div>
          )}
          <p className="card__summary">{project.detail}</p>
          {project.images && project.images[1] && (
            <div className="card__image-section">
              <img src={project.images[1]} alt={`${project.title} demo`} className="card__image" loading="lazy" />
            </div>
          )}
          <div className="card__tags">{tagsHTML}</div>
          <footer className="card__links">{linksHTML}</footer>
        </div>
      </TiltCard>
    );
  }

  return (
    <TiltCard
      as="article"
      className="card card--project"
      onClick={() => window.open(`/?project=${project.id}`, "_blank", "noopener")}
      style={{ cursor: "pointer" }}
    >
      <header className="card__header">
        <h3 className="card__title">{project.title}</h3>
      </header>
      <p className="card__summary">{project.summary}</p>
      <div className="card__metrics">{metricsHTML}</div>
      <div className="card__tags">{tagsHTML}</div>
      <footer className="card__links">{linksHTML}</footer>
    </TiltCard>
  );
}

export default function Projects({ limit }) {
  const [projects, setProjects] = useState(null);
  const gridRef = useStaggerReveal();

  useEffect(() => {
    fetchWithCache("/data/projects.json")
      .then(setProjects)
      .catch((err) => console.error("Could not load projects.json", err));
  }, []);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section__eyebrow">Projects</span>
          <SplitText
            as="h2"
            id="projects-heading"
            className="section__heading"
            baseDelay={0.1}
            staggerDelay={0.06}
          >
            Selected work
          </SplitText>
          <p className="section__intro">
            ML, NLP, and software projects that show the range from notebooks to deployed applications.
          </p>
        </div>

        <div className="projects-grid stagger-children" ref={gridRef}>
          {projects
            ? projects.slice(0, limit || projects.length).map((project) => <ProjectCard project={project} key={project.id} />)
            : Array.from({ length: 3 }).map((_, i) => (
                <div className="card" key={i}>
                  <div className="skeleton skeleton--heading" />
                  <div className="skeleton skeleton--text" />
                  <div className="skeleton skeleton--text" style={{ width: "80%" }} />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
