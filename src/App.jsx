import { useState, useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import useScrollProgress from "./hooks/useScrollProgress";
import useMousePosition from "./hooks/useMousePosition";
import Scene3D from "./canvas/Scene";
import CustomCursor from "./components/CustomCursor";
import SkipLink from "./components/SkipLink";
import LoadingScreen from "./components/LoadingScreen";
import Prologue from "./components/Prologue";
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

function useMediaQuery(query) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatch(mq.matches);
    const handler = (e) => setMatch(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return match;
}

function useQueryParam(key) {
  const [value, setValue] = useState(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setValue(params.get(key));
  }, []);
  return value;
}

export default function App() {
  const projectId = useQueryParam("project");
  const sectionParam = useQueryParam("section");
  const [phase, setPhase] = useState("loading");
  const { progress, section: activeSection } = useScrollProgress();
  const mouse = useMousePosition();
  const isMobile = useMediaQuery("(max-width: 767px)");

  function handleLoadComplete() {
    setPhase("prologue");
  }

  function handlePrologueComplete() {
    setPhase("content");
  }

  if (sectionParam) {
    return (
      <ThemeProvider>
        <CustomCursor />
        <SectionPage section={sectionParam} />
      </ThemeProvider>
    );
  }

  if (projectId) {
    return (
      <ThemeProvider>
        <CustomCursor />
        <ProjectDetail
          projectId={projectId}
          onBack={() => window.close()}
        />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      {phase === "loading" && <LoadingScreen onComplete={handleLoadComplete} />}
      {phase === "prologue" && <Prologue text="code. learn. ship. repeat." onComplete={handlePrologueComplete} />}
      {phase !== "loading" && (
        <>
          <SkipLink />
          <CustomCursor />
          <Header />
          <Scene3D progress={progress} mouse={mouse} isMobile={isMobile} />
          <main id="main" className={isMobile ? "main--mobile" : "main--desktop"}>
            <Hero />
            <About />
            <Skills />
            <Projects limit={3} />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </ThemeProvider>
  );
}
