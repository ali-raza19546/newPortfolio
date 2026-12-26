"use client";

const experiences = [
  [
    "01",
    "Frontend Developer Intern",
    "Progree",
    "2026",
    "Worked on frontend development tasks using React and modern web technologies, with a focus on responsive interfaces, reusable components, and practical development workflows.",
  ],
  [
    "02",
    "MERN Stack Developer",
    "Independent",
    "2024 – Present",
    "Building full-stack web applications using MongoDB, Express.js, React, and Node.js, with a focus on clean code, responsive interfaces, and reliable backend systems.",
  ],

  [
    "03",
    "Web Developer Intern",
    "JPR Solutions",
    "2026",
    "Worked on web development projects while building practical experience in frontend development, JavaScript, and creating responsive, user-focused interfaces.",
  ],
];

export function ExperienceTimeline() {
  return (
    <section
      className="experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-index">06 — Experience</div>
      <div className="experience-heading">
        <h2 id="experience-title">
          The path
          <br />
          <em>so far.</em>
        </h2>
        <p>
          A concise record of the roles, projects, and environments that have
          shaped the work.
        </p>
      </div>
      <div className="experience-list">
        {experiences.map(([number, role, organization, date, description]) => (
          <article className="experience-item" key={number}>
            <span className="experience-number">{number}</span>
            <p className="experience-date">{date}</p>
            <div>
              <h3>{role}</h3>
              <p className="experience-org">{organization}</p>
            </div>
            <p className="experience-description">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
