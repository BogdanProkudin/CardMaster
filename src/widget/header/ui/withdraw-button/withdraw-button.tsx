import Image from "next/image";

import styles from "./withdraw-button.module.scss";

export const WithDrawButton = () => {
  return (
    <div className={styles.withdrawButtonContainer}>
      <button className={styles.withdrawButton}>Withdraw</button>
      <div className={styles.divider} />
      <Image width={40} height={40} alt="money icon" src={"/money-icon.png"} />
    </div>
  );
};
