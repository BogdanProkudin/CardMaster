import Link from "next/link";

import styles from "./play-now-button.module.scss";

export const PlayNowButton = () => {
  return (
    <Link href={"choose-mode"} className={styles.playButton}>
      Play Now
    </Link>
  );
};
