import styles from "./hero-section.module.scss";

import { AuthButton } from "./components/auth-button";
import { PlayNowButton } from "./components/play-now-button";

export const HeroSection = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.contentContainer}>
        <div className={styles.textContainer}>
          <h1 className={styles.title}>CardMaster</h1>
          <p className={styles.sub_title}>
            Play Blackjack <br /> and Poker online
          </p>
          <PlayNowButton />
        </div>
        <div className={styles.backgroundImage} />
      </div>
      <AuthButton />
    </section>
  );
};
