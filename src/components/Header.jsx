import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { useScrollSpy } from "../hooks/useScrollSpy";

const NAV_ITEMS = [
  { href: "/?section=about", label: "About" },
  { href: "/?section=skills", label: "Skills" },
  { href: "/?section=projects", label: "Projects" },
  { href: "/?section=resume", label: "Resume" },
  { href: "/?section=contact", label: "Contact" },
];

const SECTION_IDS = ["about", "skills", "projects", "resume", "contact"];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useScrollSpy(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLight = theme === "light";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  function handleNavClick(e, href) {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      const headerH = 72;
      const pos = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top: pos, behavior: "smooth" });
      setMobileOpen(false);
    }
  }

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} role="banner">
      <div className="container header-inner">
          <a href="/" className="logo">
          NK<span className="logo-dot">.</span>
        </a>

        <nav aria-label="Primary" className="nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeId === item.href.slice(1) ? "page" : undefined}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={isLight}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            onClick={toggleTheme}
            data-tooltip="Toggle theme"
          >
            {isLight ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a className="btn btn--ghost btn--sm" href="/resume/Nand_Kishor_Kumar_Resume.pdf" target="_blank" download>
            Resume
          </a>

          <button
            className={`mobile-nav-toggle${mobileOpen ? " is-active" : ""}`}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav container${mobileOpen ? " is-open" : ""}`}
        aria-label="Mobile"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={activeId === item.href.slice(1) ? "page" : undefined}
            onClick={(e) => handleNavClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
