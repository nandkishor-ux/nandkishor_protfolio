import { useState, useEffect, useRef } from "react";

function splitChars(text) {
  return text.split("").map((ch, i) => ({
    char: ch === " " ? "\u00A0" : ch,
    isSpace: ch === " ",
    delay: Math.floor(Math.random() * 10),
  }));
}

export default function Prologue({ text, onComplete }) {
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const t1 = setTimeout(() => {
      if (mounted.current) setVisible(true);
    }, 200);
    const t2 = setTimeout(() => {
      if (mounted.current) setHidden(true);
    }, 3200);
    const t3 = setTimeout(() => {
      if (onComplete) onComplete();
    }, 4000);

    return () => {
      mounted.current = false;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  const chars = splitChars(text);

  return (
    <div className={`ivr-prologue${hidden ? " is-hidden" : ""}`}>
      <p className="ivr-prologue__text">
        {chars.map((ch, i) => (
          <span
            key={i}
            className={`ivr-letter${ch.isSpace ? " space" : ""}`}
            style={{
              "--char-index": i,
              transitionDelay: visible
                ? `${ch.delay * 0.05 + 0.3}s`
                : "0s",
              transitionDuration: visible
                ? "opacity 1.68s, filter 2.28s, transform 1.2s"
                : "0s",
            }}
          >
            {ch.char}
          </span>
        ))}
      </p>
    </div>
  );
}
