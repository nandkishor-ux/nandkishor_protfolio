import { useRef, useEffect, useState, useId } from "react";

export default function TextReveal({
  children,
  as: Tag = "p",
  staggerDelay = 0.06,
  baseDelay = 0.2,
  className = "",
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const uid = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const chars = String(children).split("");

  return (
    <Tag ref={ref} className={`${className}`} {...props}>
      {chars.map((ch, i) => (
        <span
          key={`${uid}-${i}`}
          className={`ivr-letter${ch === " " ? " space" : ""}${visible ? " is-visible" : ""}`}
          style={{
            "--char-index": i,
            transitionDelay: visible
              ? `${baseDelay + i * staggerDelay}s`
              : "0s",
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </Tag>
  );
}
