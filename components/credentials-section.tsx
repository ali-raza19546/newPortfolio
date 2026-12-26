"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export function CredentialsSection() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <section
      className="credentials-section"
      id="credentials"
      aria-labelledby="credentials-title"
    >
      <div className="section-index">05 — Credentials</div>
      <div className="credential-layout">
        <button
          className="certificate-preview"
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open certificate preview"
        >
          <img src="./certificate.png" alt="" />
          <span className="preview-hint">Click to enlarge ↗</span>
        </button>
        <div className="credential-copy">
          <p className="credential-kicker">Professional credential</p>
          <h2 id="credentials-title">
            Frontend Development
            <br />
            <em>Internship</em>
          </h2>
          <dl>
            <div>
              <dt>Organization</dt>
              <dd>Progree</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>5 August - 5 September</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>1 month</dd>
            </div>
          </dl>
          <p className="credential-description">
            Completed a Frontend Development Internship, gaining hands-on
            experience in building responsive and user-friendly web interfaces.
            Worked with modern frontend technologies, followed clean coding
            practices, and contributed to real-world development tasks while
            continuously improving problem-solving and development skills.
          </p>
          <button
            className="button button-primary"
            type="button"
            onClick={() => setOpen(true)}
          >
            View certificate <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      {open && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              className="modal-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>
            <img src="./certificate.png" alt="" />
          </div>
        </div>
      )}
    </section>
  );
}
