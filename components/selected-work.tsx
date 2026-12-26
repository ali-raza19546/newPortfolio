"use client";

import { isListIndexDisabled } from "@base-ui/react/internals/composite";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "Full-Stack Web Application",
    name: "Social Media",
    description:
      "A full-stack social media platform built with the MERN stack, focused on user authentication, profile management, content sharing, and interactive user experiences. The application connects a responsive frontend with a structured backend to provide a practical foundation for a modern social platform.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    year: "2025",
    layout: "project-featured",
    theme: "project-aurora",
    imageUrl: "./socialMedia.png",
    imageAlt: "Social Media platform preview",
    link: "",
    githubUrl: "",
  },
  {
    number: "02",
    category: "Full-Stack Web Application",
    name: "Chat App",
    description:
      "A MERN-based chat application designed around a clear and responsive messaging experience. The project combines a React interface with a Node.js and Express backend and MongoDB data storage to handle users, conversations, and message-related data in a structured full-stack environment.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    year: "2026",
    layout: "project-featured",
    theme: "project-aurora",
    imageUrl: "./chatApp.png",
    imageAlt: "Chat application preview",
    link: "",
    githubUrl: "",
  },
  {
    number: "03",
    category: "Frontend Web Experience",
    name: "Landing Page",
    description:
      "A modern responsive landing page developed with a strong focus on visual hierarchy, clean layouts, responsive behavior, and a smooth user experience. The interface is structured to present content clearly across desktop, tablet, and mobile screen sizes.",
    stack: ["React", "Tailwind CSS"],
    year: "2026",
    layout: "project-featured",
    theme: "project-aurora",
    imageUrl: "./landing-page.png",
    imageAlt: "Landing page preview",
    link: "",
    githubUrl: "",
  },
  {
    number: "04",
    category: "Frontend Web Application",
    name: "Weather App",
    description:
      "A responsive weather application built to present weather information through a simple and accessible interface. The project focuses on API-based data handling, clear information presentation, responsive UI design, and a smooth user experience across different screen sizes.",
    stack: ["React", "API Integration", "Tailwind CSS"],
    year: "2026",
    layout: "project-featured",
    theme: "project-aurora",
    imageUrl: "./weather.png",
    imageAlt: "Weather application preview",
    link: "",
    githubUrl: "",
  },
];
function ProjectVisual({
  theme,
  name,
  imageUrl,
  imageAlt,
}: {
  theme: string;
  name: string;
  imageUrl?: string;
  imageAlt?: string;
}) {
  return (
    <div
      className={`project-visual ${theme} ${imageUrl ? "project-visual-image" : ""}`}
      role="img"
      aria-label={imageAlt || `${name} project placeholder preview`}
    >
      {imageUrl ? (
        <img
          className="project-image"
          src={imageUrl}
          alt={imageAlt || `${name} preview`}
        />
      ) : (
        <div className="visual-window">
          <div className="window-bar">
            <span />
            <span />
            <span />
            <b>{name}</b>
          </div>
          <div className="visual-content">
            <div className="visual-sidebar">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="visual-dashboard">
              <div className="visual-line short" />
              <div className="visual-line" />
              <div className="visual-blocks">
                <span />
                <span />
                <span />
              </div>
              <div className="visual-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      )}
      <span className="placeholder-note">
        {imageUrl ? "Project preview" : "Project preview / replace with image"}
      </span>
    </div>
  );
}

function ProjectMeta({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="project-meta">
      <div className="project-kicker">
        <span>{project.number}</span>
        <span>{project.category}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="project-details">
        <div>
          <span className="detail-label">Technology</span>
          <span>{project.stack.join(" · ")}</span>
        </div>
        <div>
          <span className="detail-label">Year</span>
          <span>{project.year}</span>
        </div>
      </div>
      <div className="project-links">
        {project.link ? (
          <a
            className="case-study-link"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            View project <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : (
          <button
            className="case-study-link"
            type="button"
            onClick={() => document.getElementById("work-status")?.focus()}
            aria-describedby="work-status"
          >
            Case study details pending{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        )}
        {project.githubUrl ? (
          <a
            className="project-link-secondary"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <section className="selected-work" id="work" aria-labelledby="work-title">
      <div className="work-heading">
        <p className="section-index">04 — Featured projects</p>
        <h2 id="work-title">
          A few things
          <br />
          <em>built with care.</em>
        </h2>
        <p className="work-intro">
          Digital products shaped by curiosity, clarity, and a close attention
          to how people move through an interface.
        </p>
      </div>
      <p className="work-status" id="work-status" role="status" tabIndex={-1}>
        Project titles, images, case studies, and technical details are
        placeholders until verified source material is provided.
      </p>
      <div className="projects-list">
        {projects.map((project, index) => (
          <article
            className={`project ${index % 2 !== 0 ? "project-reverse" : ""} ${project.layout}`}
            id={`case-study-${project.number}`}
            key={project.number}
          >
            <ProjectVisual
              theme={project.theme}
              name={project.name}
              imageUrl={project.imageUrl}
              imageAlt={project.imageAlt}
            />
            <ProjectMeta project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
