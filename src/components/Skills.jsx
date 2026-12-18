import {
  Code2,
  Smartphone,
  Server,
  Database,
  Terminal,
  Wrench,
  Globe,
  KeyRound,
  DatabaseZap,
  Cloud,
} from "lucide-react";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiFlutter,
  SiDart,
  SiSpringboot,
  SiPhp,
  SiLaravel,
  SiFlask,
  SiJsonwebtokens,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiSqlite,
  SiFirebase,
  SiPython,
  SiC,
  SiGit,
  SiGithub,
  SiPostman,
  SiIntellijidea,
  SiApachemaven,
  SiVercel,
  SiRender,
} from "react-icons/si";

import { FaJava, FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { TbBrandCSharp } from "react-icons/tb";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
    ],
  },

  {
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "PHP", icon: SiPhp },
      { name: "Laravel", icon: SiLaravel },
      { name: "Flask", icon: SiFlask },
      { name: "REST APIs", icon: Globe },
      { name: "JWT", icon: SiJsonwebtokens },
    ],
  },

  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: [
      { name: "Flutter", icon: SiFlutter },
      { name: "Dart", icon: SiDart },
    ],
  },

  {
    title: "Programming Languages",
    icon: Terminal,
    skills: [
      { name: "C", icon: SiC },
      { name: "C#", icon: TbBrandCSharp },
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
      { name: "PHP", icon: SiPhp },
      { name: "Dart", icon: SiDart },
    ],
  },

  {
    title: "Database Management",
    icon: Database,
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "SQLite", icon: SiSqlite },
      { name: "Firebase", icon: SiFirebase },
      { name: "SQL", icon: DatabaseZap },
    ],
  },

  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code", icon: VscVscode },
      { name: "IntelliJ IDEA", icon: SiIntellijidea },
      { name: "Maven", icon: SiApachemaven },
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
];

function Skills() {
  return (
    <section
      className="section skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="container">

        {/* Section heading */}
        <div className="section-heading">
          <p className="section-subtitle">
            WHAT I WORK WITH
          </p>

          <h2 id="skills-heading">
            Technical <span className="accent">Skills</span>
          </h2>

          <p className="skills-description">
            The languages, frameworks, databases, and tools
            I use to build web and mobile applications.
          </p>
        </div>

        {/* Skills grid */}
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <article
                className="skill-card"
                key={group.title}
              >
                {/* Card header */}
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <GroupIcon
                      size={25}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{group.title}</h3>
                </div>

                {/* Divider */}
                <div
                  className="skill-divider"
                  aria-hidden="true"
                ></div>

                {/* Technology tags */}
                <ul className="skill-tags">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <li
                        className="skill-item"
                        key={skill.name}
                      >
                        <SkillIcon
                          className="technology-icon"
                          size={17}
                          aria-hidden="true"
                        />

                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;