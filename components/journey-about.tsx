"use client";

import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    year: "YEAR",
    role: "Role title unavailable",
    company: "Company undisclosed",
    description:
      "Professional experience details will be added when the source information is available.",
  },
  {
    year: "YEAR",
    role: "Role title unavailable",
    company: "Company undisclosed",
    description:
      "Professional experience details will be added when the source information is available.",
  },
  {
    year: "YEAR",
    role: "Role title unavailable",
    company: "Company undisclosed",
    description:
      "Professional experience details will be added when the source information is available.",
  },
];

export function JourneyAbout() {
  return (
    <>
      <section
        className="journey-section"
        id="experience"
        aria-labelledby="journey-title"
      >
        <div className="journey-header">
          <p className="section-index">03 — Experience</p>
          <div>
            <h2 id="journey-title">
              The <em>journey</em>
              <br />
              so far.
            </h2>
            <p className="journey-intro">
              A considered path through the practice of making software, with
              the details left open until they can be told accurately.
            </p>
          </div>
          <p className="engineering-note">Chronology / 001—003</p>
        </div>
        <div className="timeline" role="list">
          {experiences.map((item, index) => (
            <article
              className="timeline-item"
              role="listitem"
              key={`${item.year}-${index}`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span>0{index + 1}</span>
              </div>
              <p className="timeline-year">{item.year}</p>
              <div className="timeline-role">
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <p className="timeline-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-title">
        <div className="identity-block" aria-label="Personal identity">
          <span className="identity-monogram">UM</span>
          <span className="identity-caption">
            Personal practice
            <br />/ independent builder
          </span>
        </div>
        <div className="about-copy">
          <p className="section-index">04 — About</p>
          <h2 id="about-title">
            Software should
            <br />
            feel <em>inevitable.</em>
          </h2>
          <p className="about-lede">
            I approach development as a form of editing: remove the unnecessary,
            understand the human need underneath the brief, and make every
            interaction earn its place.
          </p>
          <div className="about-columns">
            <p>
              I move between frontend detail and backend structure without
              treating them as separate disciplines. The best products are
              coherent all the way through.
            </p>
            <p>
              That means asking better questions early, building in small loops,
              and leaving enough room for the idea to become clearer in the
              process.
            </p>
          </div>
          <a className="text-link about-link" href="#contact">
            Work together <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
