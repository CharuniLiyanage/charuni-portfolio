
const experiences = [
  {
    type: "Project-Based Internship",
    title: "Full Stack Web Development Intern",
    organization: "Datheon",
    location: "Remote | Project-Based Program",
    period: "December 2026 | 1 Month",
    description:
      "Completed a one-month project-based internship, developing three responsive web applications: Developer Portfolio, TaskFlow, and SkyCast using React, JavaScript, Tailwind CSS, and REST APIs. Achieved a technical evaluation score of 9.5/10 with Grade A+ (Distinction with High Honors).",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship",
      },
      {
        label: "Project Showcase",
        url: "https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/",
      },
    ],
  },
  {
    type: "Work Experience",
    title: "Trainee",
    organization: "People's Bank",
    location: "Nivitigala, Sri Lanka",
    period: "September 2023 – August 2024",
    description:
      "Completed a trainee placement at People's Bank, gaining practical experience in a professional workplace environment.",
  },
  {
    type: "Project Experience",
    title: "Map and Alert Module Developer",
    organization: "HEC Awareness and Alert Application",
    location: "University Group Project",
    period: "",
    description:
      "Worked on the map and alert module of a Human-Elephant Conflict awareness application, supporting electric fence updates, incident reporting, and injured elephant reporting.",
  },
  {
    type: "Open Source Program",
    title: "Selected Participant – SSoC Season 5",
    organization: "Social Summer of Code",
    location: "Open Source Program",
    period: "",
    description:
      "Selected to participate in Social Summer of Code (SSoC) Season 5.",
  },
  {
    type: "Volunteer Experience",
    title: "Finance Team Volunteer",
    organization: "Road to Rush Coder 3.0",
    location:
      "Computer Science Students' Society, University of Ruhuna",
    period: "",
    description:
      "Contributed to the finance team for the Road to Rush Coder 3.0 event.",
  },
  {
    type: "Volunteer Experience",
    title: "Finance Team Member",
    organization: "Animus 1.0",
    location:
      "Computer Science Students' Society, University of Ruhuna",
    period: "",
    description:
      "Participated in the finance team for Animus 1.0, a cybersecurity and Capture The Flag (CTF) event.",
  },
];

function Experience() {
  return (
    <section
      className="section experience-section"
      id="experience"
    >
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">MY JOURNEY</p>

          <h2>
            Experience &{" "}
            <span className="accent">Activities</span>
          </h2>

          <p className="experience-intro">
            My professional experience, project contributions,
            and extracurricular activities.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((item) => (
            <article
              className="experience-card"
              key={`${item.organization}-${item.title}`}
            >
              <div className="experience-marker">
                <span></span>
              </div>

              <div className="experience-content">
                <p className="experience-type">
                  {item.type}
                </p>

                <h3>{item.title}</h3>

                <h4>{item.organization}</h4>

                <p className="experience-location">
                  {item.location}
                </p>

                {item.period && (
                  <span className="experience-period">
                    {item.period}
                  </span>
                )}

                <p className="experience-description">
                  {item.description}
                </p>

                {/* Experience Links */}
                {Array.isArray(item.links) &&
                  item.links.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "12px",
                        marginTop: "18px",
                        visibility: "visible",
                        opacity: 1,
                      }}
                    >
                      {item.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px",
                            padding: "10px 16px",
                            border: "1px solid #f97316",
                            borderRadius: "8px",
                            color: "#f97316",
                            background: "transparent",
                            fontSize: "13px",
                            fontWeight: 600,
                            textDecoration: "none",
                            cursor: "pointer",
                            visibility: "visible",
                            opacity: 1,
                          }}
                        >
                          {link.label}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
