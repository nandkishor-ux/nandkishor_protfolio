import { useRef, useEffect, useState } from "react";

export default function ScrollSection({ children, className = "", ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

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
        } else {
          setVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "-80px 0px'"}
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={`scroll-section ${className}`} {...props}>
      <div className={`scroll-section__content${visible ? " is-visible" : ""}`}>
        {children}
      </div>
    </section>
  );
}
