import { useState, useEffect, useRef, useCallback } from "react";

function isTouchDevice() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const ringRef = useRef();
  const raf = useRef();
  const ringPos = useRef({ x: -100, y: -100 });
  const touch = isTouchDevice();

  const handleMouse = useCallback((e) => {
    setPos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    if (touch) return;

    function animate() {
      const rp = ringPos.current;
      rp.x += (pos.x - rp.x) * 0.12;
      rp.y += (pos.y - rp.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rp.x - 12}px, ${rp.y - 12}px)`;
      }
      raf.current = requestAnimationFrame(animate);
    }
    raf.current = requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMouse, { passive: true });

    const interactive = document.querySelectorAll(
      "a, button, .card, .skills-group, .about-fact, .contact-link, .btn, .tag"
    );
    const addHover = () => setHovering(true);
    const removeHover = () => setHovering(false);
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", handleMouse);
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [pos.x, pos.y, touch]);

  if (touch) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: "var(--color-primary)",
          pointerEvents: "none",
          zIndex: 99999,
          transform: `translate(${pos.x - 3}px, ${pos.y - 3}px)`,
          transition: "transform 0.05s linear",
          boxShadow: "0 0 8px var(--color-primary-glow)",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 24,
          height: 24,
          borderRadius: "50%",
          border: "1.5px solid var(--color-primary)",
          pointerEvents: "none",
          zIndex: 99998,
          opacity: hovering ? 0.6 : 0.3,
          transform: `translate(${pos.x - 12}px, ${pos.y - 12}px) scale(${hovering ? 1.5 : 1})`,
          transition: "opacity 0.3s ease, transform 0.3s ease, border-color 0.3s ease",
          boxShadow: "0 0 12px rgba(103,242,138,0.25)",
        }}
      />
    </>
  );
}
