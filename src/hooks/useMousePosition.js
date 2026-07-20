import { useState, useEffect, useRef } from "react";

export default function useMousePosition() {
  const [normalized, setNormalized] = useState({ x: 0, y: 0 });
  const raf = useRef();

  useEffect(() => {
    function handleMouse(e) {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      raf.current = requestAnimationFrame(() => {
        setNormalized({ x, y });
      });
    }
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return normalized;
}
