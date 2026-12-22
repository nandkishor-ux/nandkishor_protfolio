import { Component, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const CHAPTERS = [
  ["intro", "The lab", "Meet the builder"],
  ["projects", "Inference workstation", "Selected engineering work"],
  ["about", "Research desk", "A little about me"],
  ["skills", "Toolbench", "My engineering stack"],
  ["resume", "Field notes", "Research & achievements"],
  ["contact", "Signal tower", "Let's connect"],
];

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function LabStage({ Scene }) {
  const { theme } = useTheme();
  const [eligible, setEligible] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const progress = useRef(0);
  const readyHandler = useCallback(() => setReady(true), []);
  const failureHandler = useCallback(() => { setFailed(true); setReady(false); }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)");
    const update = () => { setEligible(mq.matches); if (!mq.matches) setReady(false); };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const reference = window.innerHeight * 0.4;
      const rects = CHAPTERS.map(([id]) => document.getElementById(id)?.getBoundingClientRect());
      let index = 0;
      for (let i = 1; i < rects.length; i++) if (rects[i] && rects[i].top <= reference) index = i;
      setActive(index);
      // Interpolate camera targets as the next chapter enters the viewport.
      const next = rects[index + 1];
      const span = window.innerHeight * 0.68;
      progress.current = next ? index + Math.min(1, Math.max(0, (reference + span - next.top) / span)) : index;
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    const main = document.querySelector(".lab-chapters");
    if (main) ro?.observe(main);
    return () => { cancelAnimationFrame(frame); ro?.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);

  const live = eligible && enabled && !failed;
  const current = CHAPTERS[active];
  return (
    <aside className="lab-stage" aria-label="Portfolio chapter navigator">
      <div className="lab-stage__top"><span className="lab-stage__brand">NK / AI LAB</span><span className="lab-stage__mode"><i aria-hidden="true" />{live && ready ? "3D live" : "Static view"}</span></div>
      <div className="lab-stage__visual">
        <div className={"lab-fallback" + (live && ready ? " is-hidden" : "")} aria-hidden="true">
          <div className="lab-fallback__orbit" />
          <div className="lab-fallback__platform"><div/><div/><div/></div>
          <div className="lab-fallback__robot"><div className="lab-fallback__antenna"/><div className="lab-fallback__face"><i/><i/><b/></div><div className="lab-fallback__body"/></div>
          <div className="lab-fallback__tile lab-fallback__tile--one">AI</div><div className="lab-fallback__tile lab-fallback__tile--two">RAG</div>
        </div>
        {live && <SceneBoundary onFailure={failureHandler}><Suspense fallback={null}><Scene progress={progress} theme={theme} onReady={readyHandler} onFailure={failureHandler} /></Suspense></SceneBoundary>}
      </div>
      <div className="lab-stage__caption"><span>{String(active + 1).padStart(2, "0")} / 06</span><div><strong>{current[1]}</strong><p>{current[2]}</p></div></div>
      <div className="lab-stage__bottom">
        <nav aria-label="Scene chapters" className="lab-stage__navigation">{CHAPTERS.map(([id, name], index) => <a key={id} href={"#" + id} aria-label={name} title={name} aria-current={active === index ? "location" : undefined} />)}</nav>
        {eligible && !failed && <button type="button" className="lab-stage__motion" onClick={() => { setReady(false); setEnabled(v => !v); }}>{enabled ? "Pause 3D" : "Enable 3D"}</button>}
      </div>
    </aside>
  );
}
