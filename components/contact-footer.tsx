"use client";

import { useState } from "react";

const unavailableEmail =
  "Email address unavailable — add verified contact details";

export function ContactFooter() {
  const [emailAvailable] = useState(false);

  return (
    <>
      <section
        className="contact-section"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className="contact-index">07 / CONTACT</div>
        <div className="contact-main">
          <p className="contact-kicker">A useful next step</p>
          <h2 id="contact-heading">
            LET&apos;S BUILD
            <br />
            SOMETHING
            <br />
            <em>USEFUL.</em>
          </h2>
          <p className="contact-copy">
            Have an idea, product or technical challenge?
            <br />
            Let&apos;s discuss it.
          </p>
          <div className="contact-actions">
            <button
              className="button button-primary contact-button"
              type="button"
              onClick={() =>
                document
                  .getElementById("email-status")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" })
              }
            >
              START A CONVERSATION <span aria-hidden="true">↗</span>
            </button>
            {emailAvailable ? (
              <a
                className="text-link contact-email"
                href="mailto:replace@example.com"
              >
                EMAIL ME <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button
                className="text-link contact-email contact-unavailable"
                type="button"
                aria-describedby="email-status"
              >
                EMAIL ME <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
          <p
            className="email-status"
            id="email-status"
            role="status"
            tabIndex={-1}
          >
            {unavailableEmail} — EMAIL LINK PENDING
          </p>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-identity">
          <strong>
            <div className="flex items-center">
              <img src="./logo.jpeg" className="w-12 h-12" alt="logo" />
              <span>.</span>
            </div>
          </strong>
          <p>MERN Stack Developer</p>
        </div>
        <nav className="footer-links" aria-label="Social links">
          <button
            type="button"
            onClick={() => document.getElementById("email-status")?.focus()}
            aria-label="GitHub link unavailable"
          >
            GitHub <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            onClick={() => document.getElementById("email-status")?.focus()}
            aria-label="LinkedIn link unavailable"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            onClick={() => document.getElementById("email-status")?.focus()}
            aria-label="Email unavailable"
          >
            Email <span aria-hidden="true">↗</span>
          </button>
        </nav>
        <p className="footer-year">© Portfolio</p>
      </footer>
    </>
  );
}

export default ContactFooter;
