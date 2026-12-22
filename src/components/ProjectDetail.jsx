import { useState, useEffect } from "react";
import { fetchWithCache } from "../utils/dataCache";

export default function ProjectDetail({ projectId, onBack }) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchWithCache("/data/projects.json")
      .then((data) => {
        const found = data.find((p) => p.id === projectId);
        setProject(found || null);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, [projectId]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} | Nand Kishor Kumar`;
  }, [project]);

  if (loading) {
    return (
      <div className="detail-page">
        <div className="container" style={{ paddingTop: "6rem" }}>
          <div className="skeleton skeleton--heading" style={{ width: "50%", marginBottom: 16 }} />
          <div className="skeleton skeleton--text" />
          <div className="skeleton skeleton--text" style={{ width: "80%" }} />
          <div className="skeleton skeleton--text" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="detail-page">
        <div className="container" style={{ paddingTop: "6rem", textAlign: "center" }}>
          <h1>{error ? "Could not load project" : "Project not found"}</h1>
          <button className="btn btn--primary" onClick={onBack} style={{ marginTop: "2rem" }}>
            Back to portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="container" style={{ paddingTop: "6rem", paddingBottom: "4rem" }}>
        <button className="btn btn--ghost" onClick={onBack} style={{ marginBottom: "2rem", display: "inline-flex", alignItems: "center", gap: 8 }}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="detail__header">
          <div>
            <h1 className="detail__title">{project.title}</h1>
            {project.featured && <span className="badge badge--primary">Featured</span>}
          </div>
          <div className="detail__actions">
            {project.links.demo && (
              <a className="btn btn--secondary" href={project.links.demo} target="_blank" rel="noopener noreferrer">
                Live Demo
              </a>
            )}
            <a className="btn btn--primary" href={project.links.github} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
              </svg>
              View on GitHub
            </a>
          </div>
        </div>

        <div className="detail__summary">
          <p className="detail__description">{project.summary}</p>
          <p className="detail__description">{project.detail}</p>
        </div>

        {project.images?.length > 0 && <div className="project-detail-images">{project.images.map((src, index) => <img key={src} src={src} alt={`${project.title} screenshot ${index + 1}`} loading="lazy" decoding="async" />)}</div>}

        <div className="detail__meta">
          <div className="detail__section">
            <h3>Technologies</h3>
            <div className="tag-grid">
              {project.tags.map((t) => (
                <span className="tag tag--accent" key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div className="detail__section">
            <h3>Key Metrics</h3>
            <ul className="detail__metrics">
              {project.metrics.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
