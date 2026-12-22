import { useState, useEffect } from "react";

export default function useMousePosition() {
  const [normalized, setNormalized] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let frame = 0;
    let latest = { x: 0, y: 0 };
    function handleMouse(event) {
      latest = { x: (event.clientX / window.innerWidth) * 2 - 1, y: -(event.clientY / window.innerHeight) * 2 + 1 };
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; setNormalized(latest); });
    }
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);
  return normalized;
}
