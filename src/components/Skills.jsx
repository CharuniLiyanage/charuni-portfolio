
import { useState } from "react";

import {
  Code2,
  Smartphone,
  Server,
  Database,
  Terminal,
  Wrench,
  Globe,
  DatabaseZap,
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

import "../Skills.css";

const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    title: "Frontend Development",
    icon: Code2,
    skills: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3Alt, color: "#38BDF8" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Vite", icon: SiVite, color: "#A78BFA" },
    ],
  },

  {
    id: "backend",
    label: "Backend",
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "PHP", icon: SiPhp, color: "#8993BE" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "Flask", icon: SiFlask, color: "#E2E8F0" },
      { name: "REST APIs", icon: Globe, color: "#38BDF8" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#D946EF" },
    ],
  },

  {
    id: "mobile",
    label: "Mobile",
    title: "Mobile Development",
    icon: Smartphone,
    skills: [
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
      { name: "Dart", icon: SiDart, color: "#0175C2" },
    ],
  },

  {
    id: "languages",
    label: "Languages",
    title: "Programming Languages",
    icon: Terminal,
    skills: [
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "C#", icon: TbBrandCSharp, color: "#A179DC" },
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "Python", icon: SiPython, color: "#FFD343" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "PHP", icon: SiPhp, color: "#8993BE" },
      { name: "Dart", icon: SiDart, color: "#0175C2" },
    ],
  },

  {
    id: "databases",
    label: "Databases",
    title: "Database Management",
    icon: Database,
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#699ECA" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQLite", icon: SiSqlite, color: "#44A9D6" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "SQL", icon: DatabaseZap, color: "#60A5FA" },
    ],
  },

  {
    id: "tools",
    label: "Tools & Platforms",
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#F0F6FC" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "IntelliJ IDEA", icon: SiIntellijidea, color: "#FE315D" },
      { name: "Maven", icon: SiApachemaven, color: "#C71A36" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Render", icon: SiRender, color: "#A78BFA" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const activeGroup = skillGroups.find(
    (group) => group.id === activeCategory
  );

  const ActiveIcon = activeGroup.icon;

  return (
    <section
      className="section skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="container">

        {/* Section Heading */}
        <div className="skills-section-heading">
          <p className="skills-eyebrow">
            TECHNICAL EXPERTISE
          </p>

          <h2 id="skills-heading">
            Technical <span>Skills</span>
          </h2>

          <p className="skills-intro">
            Explore the technologies and tools I use to
            build modern web and mobile applications.
          </p>
        </div>

        {/* Category Navigation */}
        <div
          className="skills-navigation"
          role="group"
          aria-label="Skill categories"
        >
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <button
                key={group.id}
                type="button"
                className={`skills-nav-button ${
                  activeCategory === group.id
                    ? "active"
                    : ""
                }`}
                aria-pressed={activeCategory === group.id}
                onClick={() => setActiveCategory(group.id)}
              >
                <GroupIcon
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                <span>{group.label}</span>
              </button>
            );
          })}
        </div>

        {/* Orbit Visualization */}
        <div className="skills-orbit-wrapper">
          <div
            className="skills-orbit"
            role="group"
            aria-label={activeGroup.title}
            aria-live="polite"
          >

            {/* Decorative Orbit Rings */}
            <div
              className="orbit-ring orbit-ring-outer"
              aria-hidden="true"
            />

            <div
              className="orbit-ring orbit-ring-inner"
              aria-hidden="true"
            />

            {/* Central Category */}
            <div className="orbit-center">
              <div
                className="orbit-center-content"
                key={activeCategory}
              >
                <ActiveIcon
                  className="orbit-category-icon"
                  size={38}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

                <h3>{activeGroup.title}</h3>
              </div>
            </div>

            {/* Dynamic Technologies */}
            <ul
              className="orbit-technologies"
              key={activeCategory}
            >
              {activeGroup.skills.map((skill, index) => {
                const SkillIcon = skill.icon;

                const totalSkills =
                  activeGroup.skills.length;

                const angle =
                  -Math.PI / 2 +
                  (2 * Math.PI * index) / totalSkills;

                const x =
                  50 + 38 * Math.cos(angle);

                const y =
                  50 + 38 * Math.sin(angle);

                return (
                  <li
                    className="orbit-skill"
                    key={skill.name}
                    style={{
                      "--orbit-x": `${x}%`,
                      "--orbit-y": `${y}%`,
                      "--skill-color": skill.color,
                      "--animation-delay": `${index * 65}ms`,
                    }}
                  >
                    <div className="orbit-skill-content">
                      <SkillIcon
                        className="orbit-skill-icon"
                        aria-hidden="true"
                      />

                      <span>{skill.name}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
