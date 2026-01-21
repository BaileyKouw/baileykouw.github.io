import React from "react";
import { Link } from "react-router-dom";
import { FaAsterisk, FaApple, FaGlobe, FaGooglePlay } from "react-icons/fa";
import styles from "./ProjectPage.module.css";

const Epilogged: React.FC = () => {
  return (
    <main className={styles.page}>
      {/* Back link */}
      <Link to="/" className={styles.backLink}>
        ← Back
      </Link>

      <div className={styles.textRow}>
        <FaAsterisk size={60} color={"#fd8d57"} />
        <h1 className={styles.banner}> Epilogged</h1>
      </div>

      {/* Tech pills */}
      <div className={styles.techPills}>
        <span className={styles.pill}>React Native</span>
        <span className={styles.pill}>TypeScript</span>
        <span className={styles.pill}>FastAPI</span>
        <span className={styles.pill}>Python</span>
        <span className={styles.pill}>MongoDB</span>
        <span className={styles.pill}>MeiliSearch</span>
      </div>

      {/* Links section */}
      <div className={styles.links}>
        <a
          href="https://epilogged.app"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkButton}
        >
          <FaGlobe /> Website
        </a>
        <span className={styles.linkButtonDisabled}>
          <FaApple /> App Store (coming soon...)
        </span>
        <span className={styles.linkButtonDisabled}>
          <FaGooglePlay /> Play Store (coming soon...)
        </span>
      </div>

      <p>
        {" "}
        "Track your reading, build your digital library, explore what others are
        reading, and share it all with your friends."
      </p>

      {/* Description */}
      <p className={styles.description}>
        Epilogged is a full-stack book / reading tracking app designed to help
        users track their reading progress, discover new books, and share
        insights with friends. Currently in closed beta, this project consumes
        my free time and weekends.
      </p>

      <p>
        The project uses react native / expo for the mobile app versions and
        next.js for the web app. It uses shared components between the two
        versions. The API is a python fastAPI with custom authentication, large
        data structures, and handles most of the business logic. The data is
        stored in a MongoDB database which utilizes meilisearch as there are{" "}
        <b>a lot</b> of books.
      </p>

      {/* Gallery  */}
      <div className={styles.gallery}>
        {/* First wide screenshot */}
        <div className={`${styles.imageCard} ${styles.horizontal}`}>
          <img src="/ep3.png" alt="Epilogged figma auth flow" />
          <p className={styles.imageCaption}>
            Figma designs for the authentication flow. Owning the UI/UX design
            has been a rewarding challenge filled with a lot of learning and
            trial and error.
          </p>
        </div>

        {/* Grid of portrait screenshots */}
        <div className={styles.portraitGrid}>
          <div className={styles.imageCard}>
            <img src="/ep1.png" alt="Epilogged Book Details" />
            <p className={styles.imageCaption}>
              Current library page - future plans to change
            </p>
          </div>

          <div className={styles.imageCard}>
            <img src="/ep2.png" alt="Epilogged Social Feed" />
            <p className={styles.imageCaption}>
              Current rough social feed - what your friends are reading and
              reviewing.
            </p>
          </div>

          <div className={styles.imageCard}>
            <img src="/ep4.png" alt="Epilogged Social Feed" />
            <p className={styles.imageCaption}>
              Early interest gauge website - this as well as admin tooling have
              been small side projects that have spawned from the app.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Epilogged;
