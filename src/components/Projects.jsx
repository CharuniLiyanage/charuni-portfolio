import { useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import "../projects.css";

const projects = [
  // 01. Brew & Bloom
  {
    title: "Brew & Bloom",
    category: "Full-Stack Web Application | Smart Cafe Management",
    status: "Completed & Deployed",
    statusType: "completed",

    description:
      "A personal full-stack project that modernizes cafe operations with smart table ordering, customizable menus, online reservations, live order tracking, digital service bells, billing, and QR digital receipts. Includes dedicated staff and admin portals for managing orders, tables, inventory, reviews, users, and reports.",

    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "JWT",
      "Docker",
    ],

    image: "images/Brew & Bloom.png",

    demoVideo: "videos/Brew_and_Bloom_LinkedIn_Demo.mp4",

    links: [
      {
        label: "Live Website",
        url: "https://brew-and-bloom-dun.vercel.app",
      },
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/brew-and-bloom",
      },
    ],
  },

  // 02. SkillLink
  {
    title: "SkillLink",
    category: "Mobile Applications & Admin Web",
    status: "Completed & Deployed",
    statusType: "completed",

    description:
      "A personal software development project featuring separate customer and provider mobile applications and a React admin dashboard. Connects customers with trusted local service providers.",

    technologies: [
      "Flutter",
      "React",
      "Spring Boot",
      "MySQL",
    ],

    image: "images/skilllink.png",

    links: [
      {
        label: "Mobile Application",
        url: "https://github.com/SkillLink-Mobile-Application/SkillLink/releases/tag/v1.0.0",
      },
      {
        label: "Admin Web Application",
        url: "https://skilllink-admin-web.vercel.app",
      },
      {
        label: "GitHub",
        url: "https://github.com/SkillLink-Mobile-Application/SkillLink",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gnF9zkyQ",
      },
    ],
  },

  // 03. CODEVERSE
  {
    title: "CODEVERSE",
    category: "AI-Powered Full-Stack Web Application",
    status: "Completed & Deployed",
    statusType: "completed",

    description:
      "A personal full-stack development project focused on creating an AI-powered programming learning platform. Designed to help learners explore programming courses, understand code through AI-powered explanations, practice in interactive coding environments, and track their learning progress. Includes secure authentication and personalized learning dashboards.",

    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "MongoDB",
      "REST APIs",
      "JWT",
      "Google OAuth",
    ],

    image: "images/codeverse.png",

    links: [
      {
        label: "Live Website",
        url: "https://codeverse-olive-three.vercel.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/codeverse-learning/",
      },
    ],
  },

  // 04. Wishmas
  {
    title: "Wishmas",
    category: "Interactive Christmas Web Application",
    status: "Completed & Deployed",
    statusType: "completed",

    description:
      "A personal festive web development project designed to create a magical and interactive Christmas experience. Users can create personalized Christmas cards, decorate virtual Christmas trees, share surprise gifts, generate Christmas wishes, and send magical surprise links. Features an immersive 3D Christmas world, festive animations, an Advent calendar, and background music.",

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Three.js",
      "Framer Motion",
    ],

    image: "images/wishmas.jpg",

    links: [
      {
        label: "Live Website",
        url: "https://charuniliyanage.github.io/wishmas/",
      },
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/wishmas",
      },
    ],
  },

  // 05. Government Hospital Appointment Booking System
  {
    title: "Government Hospital Appointment Booking System",
    category: "Web Application",
    status: "Completed",
    statusType: "completed",

    description:
      "A personal project developed to improve my software development skills. A web-based system designed to help users manage and book appointments at government hospitals.",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
    ],

    image: "images/hospital-booking.png",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/Government-Hospital-Appointment-Booking-System",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gesG2mGb",
      },
    ],
  },

  // 06. SolarIQ
  {
    title: "SolarIQ",
    category: "Final Year Group Project",
    status: "Ongoing",
    statusType: "ongoing",

    description:
      "A final-year university group project focused on developing a smart solar energy management system with solar planning, cost estimation, and real-time energy monitoring.",

    technologies: [
      "React",
      "Flutter",
      "Spring Boot",
      "PostgreSQL",
      "ESP32",
      "MQTT",
    ],

    image: "images/solariq.png",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/SolarIQ-Project-Team/",
      },
    ],
  },

  // 07. HEC Awareness and Alert Application
  {
    title: "HEC Awareness and Alert Application",
    category: "Desktop Application | University OOP Group Project",
    status: "Group Project",
    statusType: "group",

    description:
      "A university group project developed as a desktop application to support human-elephant conflict awareness through map-based alerts, electric fence updates, incident reporting, and injured elephant reporting.",

    technologies: [
      "Java Swing",
      "SQL",
      "Spring Boot",
    ],

    image: "images/hec.png",

    links: [
      {
        label: "Frontend Repository",
        url: "https://github.com/Pasindu2025/OOP_Group_Project",
      },
      {
        label: "Backend Repository",
        url: "https://github.com/Pasindu2025/elephant-backend",
      },
      {
        label: "LinkedIn Images",
        url: "https://lnkd.in/p/gQes8TeQ",
      },
    ],
  },

  // 08. Learning Management System
  {
    title: "Learning Management System (LMS)",
    category: "Web Application",
    status: "Group Project",
    statusType: "group",

    description:
      "A university group project focused on developing a web-based Learning Management System using HTML, CSS, and JavaScript.",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    image: "images/lms.png",

    links: [
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gYMe5aVa",
      },
    ],
  },

  // 09. Royal Invites
  {
    title: "Royal Invites",
    category: "Wedding Invitation Maker",
    status: "Completed",
    statusType: "completed",

    description:
      "A personal web development project for creating personalized digital wedding invitations with downloadable PNG and PDF designs.",

    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "JavaScript",
      "Tailwind CSS",
    ],

    image: "images/royal-invites.png",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/Royal-Invites",
      },
      {
        label: "Live Demo",
        url: "https://royalinvites.infinityfreeapp.com/",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gy3bGk2z",
      },
    ],
  },

  // 10. Restaurant App
  {
    title: "Restaurant App",
    category: "Frontend Web Application",
    status: "Completed",
    statusType: "completed",

    description:
      "A personal frontend development project built with React and JavaScript to explore responsive web design and modern user interfaces.",

    technologies: [
      "React",
      "JavaScript",
      "CSS",
    ],

    image: "images/restaurant.png",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/restaurant-app",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/g4YrrWJG",
      },
    ],
  },

  // 11. University GPA Calculator
  {
    title: "University GPA Calculator",
    category: "Web Application",
    status: "Completed",
    statusType: "completed",

    description:
      "A personal project developed to improve my programming and problem-solving skills. Helps university students calculate their academic GPA.",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
    ],

    image: "images/gpa-calculator.png",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/University-GPA-Calculator",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/greR4F9E",
      },
    ],
  },
];

// Number of projects displayed initially
const FEATURED_COUNT = 4;

function Projects() {
  const [expanded, setExpanded] = useState(false);

  const projectsRef = useRef(null);
  const firstExtraProjectRef = useRef(null);

  const demoDialogRef = useRef(null);
  const demoVideoRef = useRef(null);

  const baseUrl = import.meta.env.BASE_URL;

  const demoProject = projects.find(
    (project) => project.demoVideo
  );

  const visibleProjects = expanded
    ? projects
    : projects.slice(0, FEATURED_COUNT);

  // Explore More / Hide functionality
  function toggleProjects() {
    const nextExpanded = !expanded;

    setExpanded(nextExpanded);

    requestAnimationFrame(() => {
      const target = nextExpanded
        ? firstExtraProjectRef.current
        : projectsRef.current;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      target?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });

      target?.focus({
        preventScroll: true,
      });
    });
  }

  // Open project video
  function openDemo(event) {
    const dialog = demoDialogRef.current;

    if (!dialog || typeof dialog.showModal !== "function") {
      return;
    }

    event.preventDefault();

    if (!dialog.open) {
      dialog.showModal();
    }

    const video = demoVideoRef.current;

    if (video) {
      video.play().catch((error) => {
        console.warn(
          "Video playback could not start:",
          error
        );
      });
    }
  }

  // Close project video
  function closeDemo() {
    demoDialogRef.current?.close();
  }

  // Pause video when dialog closes
  function pauseDemo() {
    const video = demoVideoRef.current;

    if (video) {
      video.pause();
    }
  }

  return (
    <section
      className="section projects-section"
      id="projects"
      ref={projectsRef}
      tabIndex={-1}
    >
      <div className="container">

        {/* Section heading */}
        <div className="section-heading">
          <p className="section-subtitle">
            MY RECENT WORK
          </p>

          <h2>
            {expanded ? "All" : "Featured"}{" "}
            <span className="accent">Projects</span>
          </h2>

          <p className="projects-intro">
            A selection of projects showcasing my experience in
            web development, mobile applications, and software
            engineering.
          </p>
        </div>

        {/* Project cards */}
        <div
          className="projects-grid"
          id="project-grid"
        >
          {visibleProjects.map((project, index) => (
            <article
              key={project.title}
              ref={
                index === FEATURED_COUNT
                  ? firstExtraProjectRef
                  : null
              }
              tabIndex={-1}
              className={
                index >= FEATURED_COUNT
                  ? "project-card extra-project"
                  : "project-card"
              }
            >
              {/* Project image */}
              <div className="project-image">
                <img
                  src={`${baseUrl}${project.image}`}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />

                <div
                  className="image-placeholder"
                  aria-hidden="true"
                >
                  {project.title}
                </div>

                {/* Project status */}
                <span
                  className={`project-status status-${project.statusType}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Project information */}
              <div className="project-details">
                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                {/* Project links */}
                <div className="project-links">
                  {project.demoVideo && (
                    <a
                      href={`${baseUrl}${project.demoVideo}`}
                      onClick={openDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-haspopup="dialog"
                    >
                      Watch Demo
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {project.links.map((link) => (
                    <a
                      key={`${link.label}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Explore More / Hide button */}
        {projects.length > FEATURED_COUNT && (
          <div className="projects-toggle-wrapper">
            <button
              type="button"
              className="projects-toggle-btn"
              onClick={toggleProjects}
              aria-expanded={expanded}
              aria-controls="project-grid"
            >
              {expanded ? (
                <>
                  Hide
                  <ChevronUp
                    size={20}
                    aria-hidden="true"
                  />
                </>
              ) : (
                <>
                  Explore More
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </div>
        )}

        {/* Project video modal */}
        {demoProject && (
          <dialog
            ref={demoDialogRef}
            className="portfolio-demo-dialog"
            aria-labelledby="portfolio-demo-title"
            onClose={pauseDemo}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeDemo();
              }
            }}
          >
            <div className="demo-dialog-content">

              {/* Video header */}
              <div className="demo-dialog-header">
                <h3 id="portfolio-demo-title">
                  {demoProject.title} - Project Demo
                </h3>

                <button
                  type="button"
                  className="demo-close-button"
                  onClick={closeDemo}
                  aria-label="Close video"
                >
                  Close
                </button>
              </div>

              {/* Video player */}
              <video
                ref={demoVideoRef}
                className="project-demo-video"
                controls
                playsInline
                preload="none"
                poster={`${baseUrl}${demoProject.image}`}
                src={`${baseUrl}${demoProject.demoVideo}`}
                aria-label={`${demoProject.title} project walkthrough`}
              >
                Your browser does not support HTML video.
              </video>

              {/* External video link */}
              <a
                className="demo-external-link"
                href={`${baseUrl}${demoProject.demoVideo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open video in a new tab ↗
              </a>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}

export default Projects;