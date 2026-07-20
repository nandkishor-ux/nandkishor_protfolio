import { useState, useEffect, useRef } from "react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const showTimer = setTimeout(() => setVisible(true), 100);

    let frame;
    const start = Date.now();
    const duration = 1800;

    function tick() {
      const elapsed = Date.now() - start;
      const p = Math.min((elapsed / duration) * 100, 100);
      if (mounted.current) setProgress(Math.floor(p));
      if (p < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          if (mounted.current) {
            setFading(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 800);
          }
        }, 400);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => {
      mounted.current = false;
      cancelAnimationFrame(frame);
      clearTimeout(showTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`ivr-loader${visible ? " is-visible" : ""}${fading ? " is-fading" : ""}`}
      role="progressbar"
      aria-label="Loading"
      aria-valuenow={progress}
    >
      <div className="ivr-loader__value">
        {String(progress).padStart(2, "0")}
        <span className="ivr-loader__percent">%</span>
      </div>
      <div className="ivr-loader__bar">
        <div className="ivr-loader__bar-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
