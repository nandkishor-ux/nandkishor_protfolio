import { useState, useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useStaggerReveal } from "../hooks/useStaggerReveal";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

const CONTACT_LINKS = [
  {
    href: "mailto:nandkishor0720@gmail.com",
    label: "Email",
    value: "nandkishor0720@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 6-10 7L2 6" />
      </svg>
    ),
  },
  {
    href: "tel:+918002210720",
    label: "Phone",
    value: "+91 8002210720",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.7 2z" />
      </svg>
    ),
  },
  {
    href: "https://github.com/nandkishor-ux",
    label: "GitHub",
    value: "nandkishor-ux",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/in/nandkishorkr/",
    label: "LinkedIn",
    value: "nandkishorkr",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: "https://maps.google.com/?q=Greater+Noida+India",
    label: "Location",
    value: "Greater Noida, India",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function Contact() {
  const formRef = useScrollReveal();
  const linksRef = useStaggerReveal();
  const [status, setStatus] = useState("");
  const [statusColor, setStatusColor] = useState("var(--color-primary)");
  const formRefEl = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const form = formRefEl.current;
    if (!form) return;

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");
    let valid = true;

    [name, email, message].forEach((field) => {
      const errorEl = field.parentElement.querySelector(".form-error");
      let fieldValid = field.value.trim().length > 0;
      if (field === email && fieldValid) {
        fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      }
      if (!fieldValid) {
        valid = false;
        errorEl.classList.add("is-visible");
        field.setAttribute("aria-invalid", "true");
      } else {
        errorEl.classList.remove("is-visible");
        field.removeAttribute("aria-invalid");
      }
    });

    if (!valid) {
      setStatus("Please fix the highlighted fields.");
      setStatusColor("var(--color-error)");
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name.value.trim()}`);
    const body = encodeURIComponent(`${message.value.trim()}\n\n— ${name.value.trim()} (${email.value.trim()})`);
    window.location.href = `mailto:nandkishor0720@gmail.com?subject=${subject}&body=${body}`;

    setStatus("Opening your email client…");
    setStatusColor("var(--color-primary)");
    
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section__eyebrow">Contact</span>
          <SplitText
            as="h2"
            id="contact-heading"
            className="section__heading"
            baseDelay={0.1}
            staggerDelay={0.06}
          >
            Let&apos;s talk
          </SplitText>
          <p className="section__intro">
            Open to Applied AI, GenAI and ML internships, graduate roles, and technical collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-links stagger-children" ref={linksRef}>
            {CONTACT_LINKS.map((link) => (
              <TiltCard
                as="a"
                className="contact-link"
                href={link.href}
                key={link.label}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                <span className="contact-link__icon" aria-hidden="true">
                  {link.icon}
                </span>
                <span className="contact-link__text">
                  <span className="contact-link__label">{link.label}</span>
                  <span className="contact-link__value">{link.value}</span>
                </span>
              </TiltCard>
            ))}
          </div>

          <form id="contact-form" className="reveal" ref={formRef} onSubmit={handleSubmit} noValidate>
            <p className="section__intro">This form opens your own email client. It does not send or store your message.</p>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" autoComplete="name" placeholder="Your name" aria-describedby="name-error" />
              <span className="form-error" id="name-error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
                Please enter your name.
              </span>
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" autoComplete="email" placeholder="you@example.com" aria-describedby="email-error" />
              <span className="form-error" id="email-error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
                Please enter a valid email.
              </span>
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" placeholder="Tell me about your opportunity…" aria-describedby="message-error" />
              <span className="form-error" id="message-error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
                Please enter a message.
              </span>
            </div>
            <button type="submit" className="btn btn--primary">
              Open email draft
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
            <p className="form-status" role="status" style={{ color: statusColor }}>
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
