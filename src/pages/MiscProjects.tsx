import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaGlobe } from "react-icons/fa";
import styles from "./ProjectPage.module.css";

type Project = {
  title: string;
  description: string;
  tech?: string[];
  github?: string;
  website?: string;
};

const projects: Project[] = [
  {
    title: "React Tip Calculator",
    description:
      "A small coding challenge to make a tip calculator using react.",
    tech: ["React", "TypeScript"],
    github: "https://github.com/BaileyKouw/tip-calculator",
  },
  {
    title: "Art Prompt Generator",
    description:
      "A tiny website that uses a random noun api to generate random art prompts, built for fun.",
    tech: ["html", "JavaScript", "CSS"],
    github: "https://github.com/BaileyKouw/art-prompt-generator",
    website: "https://baileykouw.github.io/art-prompt-generator/",
  },
];

const MiscProjects: React.FC = () => {
  return (
    <main className={styles.page}>
      <Link to="/" className={styles.backLink}>
        ← Back
      </Link>

      <div className={styles.textRow}>
        <h1 className={styles.banner}>Misc Projects / Repos</h1>
      </div>

      <div className={styles.projectsWrap}>
        {projects.map((proj) => (
          <div className={styles.projectCard} key={proj.title}>
            <h3 className={styles.projectTitle}>{proj.title}</h3>
            <p className={styles.projectDescription}>{proj.description}</p>

            {proj.tech && (
              <div className={styles.projectPills}>
                {proj.tech.map((t) => (
                  <span key={t} className={styles.pill}>
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className={styles.links}>
              {proj.github && (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkButton}
                >
                  <FaGithub /> GitHub
                </a>
              )}
              {proj.website && (
                <a
                  href={proj.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkButton}
                >
                  <FaGlobe /> Live Site
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default MiscProjects;
