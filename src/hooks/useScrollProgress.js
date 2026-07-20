import { useState, useEffect, useRef } from "react";

export default function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState(0);
  const raf = useRef();

  useEffect(() => {
    function update() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const p = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      setProgress(p);
      raf.current = requestAnimationFrame(update);
    }
    raf.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Array.from(sections).indexOf(entry.target);
            if (idx >= 0) setSection(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return { progress, section };
}
