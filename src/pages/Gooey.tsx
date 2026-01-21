import React from "react";
import { Link } from "react-router-dom";
import { FaAsterisk, FaApple, FaGooglePlay } from "react-icons/fa";
import styles from "./ProjectPage.module.css";

const Gooey: React.FC = () => {
  return (
    <main className={styles.page}>
      {/* Back link */}
      <Link to="/" className={styles.backLink}>
        ← Back
      </Link>

      <div className={styles.textRow}>
        <FaAsterisk size={60} color={"#fd8d57"} />
        <h1 className={styles.banner}>Gooey</h1>
      </div>

      {/* Tech pills */}
      <div className={styles.techPills}>
        <span className={styles.pill}>React Native</span>
        <span className={styles.pill}>TypeScript</span>
        <span className={styles.pill}>Expo</span>
      </div>

      {/* Links section */}
      <div className={styles.links}>
        <a
          href="https://apps.apple.com/us/app/gooey-merge/id6755787500"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkButton}
        >
          <FaApple /> App Store
        </a>
        <span className={styles.linkButtonDisabled}>
          <FaGooglePlay /> Play Store (coming soon...)
        </span>
      </div>

      {/* Description */}
      <p className={styles.description}>
        Gooey is a silly little app designed to experiment with mobile
        workflows, ads, and Expo deployments. It was a learning project to
        understand app distribution and testing in real-world scenarios. This
        was done to help learn about Expo, App store processes, and more in
        preparation for Epilogged distribution.
      </p>

      <p>
        Gooey is a suica like game where you start with small "goops" and try to
        merge them together. The resulting "goops" are larger and larger, and
        the aim is to not let the screen fill up.
      </p>

      <p>
        React Native was used for the app and custom physics, gameplay loop, and
        goop animation were done in typescript.
      </p>

      {/* Gallery */}
      <div className={styles.gallery}>
        {/* First wide screenshot */}
        <div className={`${styles.imageCard} ${styles.horizontal}`}>
          <img
            src="/gooey1.png"
            alt="Gooey main screen"
            className={styles.firstGooeyImg}
          />
          <p className={styles.imageCaption}>"Goop" design</p>
        </div>

        {/* Portrait grid for the other two */}
        <div className={styles.portraitGrid}>
          <div className={styles.imageCard}>
            <img src="/gooey3.png" alt="Gooey secondary screen" />
            <p className={styles.imageCaption}>
              main play screen - shows in progress game
            </p>
          </div>

          <div className={styles.imageCard}>
            <img src="/gooey2.png" alt="Gooey stats screen" />
            <p className={styles.imageCaption}>
              settings screen - allows for customization (7 custom themes) and
              color blind mode.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Gooey;
