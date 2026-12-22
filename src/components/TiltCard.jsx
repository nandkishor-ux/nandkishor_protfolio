import { useRef, useCallback, createElement } from "react";

function isTouchDevice() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

export default function TiltCard({ children, className = "", as: Tag = "div", ...props }) {
  const ref = useRef();

  const handleMove = useCallback((e) => {
    if (isTouchDevice() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg) scale3d(1.02,1.02,1.02)`;
    el.style.boxShadow = `${x * 16}px ${y * 16}px 32px rgba(0,0,0,0.3)`;
  }, []);

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.boxShadow = "";
  }, []);

  const handleTouch = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) scale3d(0.98,0.98,0.98)";
  }, []);

  const handleTouchEnd = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  }, []);

  return createElement(
    Tag,
    {
      ref,
      className,
      onMouseMove: handleMove,
      onMouseLeave: handleLeave,
      onTouchStart: isTouchDevice() ? handleTouch : undefined,
      onTouchEnd: isTouchDevice() ? handleTouchEnd : undefined,
      style: { transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease", willChange: "transform" },
      ...props,
    },
    children
  );
}
