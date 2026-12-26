"use client";

import { useState } from "react";

export function ContactFooter() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL?.trim();
  const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim();
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
    } catch {
      setEmailCopied(false);
    }
  };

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
            {email ? (
              <a
                className="text-link contact-email"
                href={`mailto:${email}`}
              >
                EMAIL ME <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button
                className="text-link contact-email contact-unavailable"
                type="button"
                onClick={() =>
                  document
                    .getElementById("email-status")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" })
                }
                aria-describedby="email-status"
              >
                CONTACT DETAILS <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
          <p
            className="email-status"
            id="email-status"
            role="status"
            tabIndex={-1}
          >
            {email
              ? emailCopied
                ? "Email address copied."
                : "Email contact is available."
              : "Email can be configured through the portfolio environment settings."}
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
          {githubUrl ? (
            <a href={githubUrl} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {linkedinUrl ? (
            <a href={linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {email ? (
            <a href={`mailto:${email}`}>
              Email <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </nav>
        <p className="footer-year">© Portfolio</p>
      </footer>
    </>
  );
}

export default ContactFooter;
