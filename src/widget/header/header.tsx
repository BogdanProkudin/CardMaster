import styles from "./header.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { UserAvatar } from "@/entities/user/ui/user-avatar/";
// eslint-disable-next-line import/no-relative-parent-imports
import { UserBalance } from "@/entities/user/ui/user-balance";
// eslint-disable-next-line import/no-relative-parent-imports
import { UserName } from "@/entities/user/ui/user-name/";

import { Coins } from "./ui/coins";
import { DepositButton } from "./ui/deposit-button";
import { WithDrawButton } from "./ui/withdraw-button";

export const Header = () => {
  return (
    <header className={styles.header}>
      <button className={styles.userContainer}>
        <div className={styles.left}>
          <UserAvatar />
          <UserName />
        </div>
        <div className={styles.right}>
          <UserBalance />
        </div>
        <Coins classname={styles} />
      </button>
      <div className={styles.actionContainer}>
        <DepositButton />
        <WithDrawButton />
      </div>
    </header>
  );
};
