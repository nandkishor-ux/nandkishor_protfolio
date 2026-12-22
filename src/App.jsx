import { lazy } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import SkipLink from "./components/SkipLink";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";
import SectionPage from "./components/SectionPage";

import LabStage from "./components/LabStage";

const LabScene = lazy(() => import("./components/LabScene"));

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("project");
  const sectionParam = params.get("section");

  return (
    <ThemeProvider>
      {sectionParam ? <SectionPage section={sectionParam} /> : projectId ?
        <ProjectDetail projectId={projectId} onBack={() => window.location.assign("/#projects")} /> :
        <>
          <SkipLink />
          <Header />
          <main id="main" className="lab-layout" tabIndex={-1}>
            <LabStage Scene={LabScene} />
            <div className="lab-chapters">
              <Hero />
              <Projects limit={3} />
              <About />
              <Skills />
              <Resume />
              <Contact />
            </div>
          </main>
          <Footer />
        </>
      }
    </ThemeProvider>
  );
}
