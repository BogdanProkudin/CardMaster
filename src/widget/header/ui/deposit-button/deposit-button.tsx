import Image from "next/image";

import styles from "./deposit-button.module.scss";

export const DepositButton = () => {
  return (
    <div className={styles.depositeButtonContainer}>
      <button className={styles.depositeButton}>Deposite</button>
      <div className={styles.divider} />
      <Image
        width={40}
        height={40}
        alt="money-icon"
        src={"/deposit-icon.png"}
      />
    </div>
  );
};
