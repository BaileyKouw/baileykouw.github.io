import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import {
  FaReact,
  FaVuejs,
  FaPython,
  FaGithub,
  FaLinkedin,
  FaHtml5,
  FaCss3,
  FaAsterisk,
} from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiFastapi } from "react-icons/si";
import { BiLogoTypescript } from "react-icons/bi";

export default function Home() {
  return (
    <main className={styles.home}>
      <div className={styles.socials}>
        <a
          href="https://github.com/baileykouw"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          <FaGithub size={40} />
        </a>

        <a
          href="https://www.linkedin.com/in/baileykouwenhoven"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          <FaLinkedin size={40} />
        </a>
      </div>

      <div className={styles.textRow}>
        <FaAsterisk size={60} color={"#fd8d57"} />
        <h1 className={styles.banner}>Hello, I'm Bailey.</h1>
      </div>
      <h3 className={styles.description}>
        I’m a full-stack software engineer who builds thoughtful,
        well-structured apps. I like learning new skills and understanding how
        things work, from backend logic to UI details.
      </h3>

      <div className={styles.textRow}>
        <FaAsterisk size={30} color={"#fd8d57"} />
        <h2 className={styles.header}> skills</h2>
      </div>
      <div className={styles.skillWrap}>
        <div className={styles.technologiesWrap}>
          <h2 className={styles.subheader}> technologies</h2>
          <div className={styles.tilesWrap}>
            <div className={styles.skillTile}>
              React.js <FaReact size={60} color="#7dFef4" />
            </div>
            <div className={styles.skillTile}>
              Vue <FaVuejs size={60} color="#7dFef4" />
            </div>
            <div className={styles.skillTile}>
              Next.js <RiNextjsFill size={60} color="#7dFef4" />
            </div>

            <div className={styles.skillTile}>
              FastAPI <SiFastapi size={60} color="#7dFef4" />
            </div>
          </div>
        </div>

        <div className={styles.technologiesWrap}>
          <h2 className={styles.subheader}> languages</h2>
          <div className={styles.tilesWrap}>
            <div className={styles.skillTile}>
              typescript <BiLogoTypescript size={60} color="#7dFef4" />
            </div>
            <div className={styles.skillTile}>
              python <FaPython size={60} color="#7dFef4" />
            </div>

            <div className={styles.skillTile}>
              html <FaHtml5 size={60} color="#7dFef4" />
            </div>
            <div className={styles.skillTile}>
              css <FaCss3 size={60} color="#7dFef4" />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.textRow}>
        <FaAsterisk size={30} color={"#fd8d57"} />
        <h2 className={styles.header}> projects</h2>
      </div>
      <div className={styles.projectsWrap}>
        {/* Epilogged */}
        <div className={styles.projectTile}>
          <div className={styles.projectImage}>
            <img
              src="/ep6.png"
              alt="Epilogged screenshot"
              className={styles.projectImage}
            />
          </div>

          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>Epilogged</h3>
            <p className={styles.projectDescription}>
              A WIP full stack book/reading tracking and social app. Currently
              in closed beta, this project consumes my free time and weekends.
            </p>

            <div className={styles.projectPills}>
              <span className={styles.pill}>React Native</span>
              <span className={styles.pill}>TypeScript</span>
              <span className={styles.pill}>FastAPI</span>
              <span className={styles.pill}>python</span>
              <span className={styles.pill}>MongoDB</span>
            </div>

            <Link to="/project/Epilogged" className={styles.projectLink}>
              View project →
            </Link>
          </div>
        </div>

        {/* Gooey */}
        <div className={styles.projectTile}>
          <div className={styles.projectImage}>
            <img
              src="/gooey1.png"
              alt="Epilogged screenshot"
              className={styles.projectImage}
            />
          </div>

          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>Gooey</h3>
            <p className={styles.projectDescription}>
              A silly app game that was made to learn more about google ad mob,
              expo, and viable work flows for distributing apps.
            </p>

            <div className={styles.projectPills}>
              <span className={styles.pill}>React Native</span>
              <span className={styles.pill}> Typescript </span>
              <span className={styles.pill}> Expo </span>
            </div>

            <Link to="/project/Gooey" className={styles.projectLink}>
              View project →
            </Link>
          </div>
        </div>

        {/* Misc Projects */}
        <div className={styles.projectTile}>
          <div className={styles.projectImage}>
            <img
              src="/misc.jpg"
              alt="Epilogged screenshot"
              className={styles.projectImg}
            />
          </div>

          <div className={styles.projectContent}>
            <h3 className={styles.projectTitle}>Misc Projects</h3>
            <p className={styles.projectDescription}>
              A collection of smaller experiments, tools, and prototypes built
              to explore new ideas, frameworks, and workflows.
            </p>

            <div className={styles.projectPills}>
              <span className={styles.pill}>Next.js</span>
              <span className={styles.pill}>React</span>
              <span className={styles.pill}>TypeScript</span>
              <span className={styles.pill}>html/css</span>
            </div>

            <Link to="/project/misc" className={styles.projectLink}>
              View projects →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
