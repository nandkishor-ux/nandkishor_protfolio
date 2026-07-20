import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Resume from "./Resume";
import Contact from "./Contact";

const SECTION_META = {
  about: { title: "About", Comp: About },
  skills: { title: "Skills", Comp: Skills },
  projects: { title: "Projects", Comp: Projects },
  resume: { title: "Resume", Comp: Resume },
  contact: { title: "Contact", Comp: Contact },
};

export default function SectionPage({ section }) {
  const meta = SECTION_META[section];
  if (!meta) {
    return (
      <div className="detail-page">
        <div className="container" style={{ paddingTop: "6rem", textAlign: "center" }}>
          <h1>Section not found</h1>
          <a className="btn btn--primary" href="/" style={{ marginTop: "2rem", display: "inline-block" }}>
            Back to portfolio
          </a>
        </div>
      </div>
    );
  }

  const Comp = meta.Comp;

  return (
    <div className="section-page">
      <div className="container" style={{ paddingTop: "5rem", paddingBottom: "2rem" }}>
        <a href="/" className="btn btn--ghost" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: "1rem" }}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          Back to portfolio
        </a>
      </div>
      <Comp />
    </div>
  );
}
