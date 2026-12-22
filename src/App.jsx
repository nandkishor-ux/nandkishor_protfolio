import { lazy, Suspense, useState, useEffect, Component } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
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

const AmbientScene = lazy(() => import("./components/AmbientScene"));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function Background() {
  const { theme } = useTheme();
  const [eligible, setEligible] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference) and (pointer: fine)");
    let timer;
    const update = () => {
      clearTimeout(timer);
      setEligible(false);
      if (query.matches) timer = setTimeout(() => setEligible(true), 600);
    };
    update();
    query.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      query.removeEventListener("change", update);
    };
  }, []);
  if (!eligible || theme === "light") return null;
  return <SceneBoundary><Suspense fallback={null}><AmbientScene /></Suspense></SceneBoundary>;
}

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
          <Background />
          <main id="main" className="main--desktop" tabIndex={-1}>
            <Hero />
            <Projects limit={3} />
            <About />
            <Skills />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </>
      }
    </ThemeProvider>
  );
}
