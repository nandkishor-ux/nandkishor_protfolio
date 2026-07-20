import { useRef, useEffect, useState, useId } from "react";

export default function SplitText({
  children,
  as: Tag = "h1",
  staggerDelay = 0.08,
  baseDelay = 0,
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
      <span style={{ display: "inline-block", overflow: "hidden" }}>
        {chars.map((ch, i) => (
          <span
            key={`${uid}-${i}`}
            className={`ivr-split-char${ch === " " ? " space" : ""}${visible ? " is-visible" : ""}`}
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
      </span>
    </Tag>
  );
}
