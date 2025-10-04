"use client";

/* eslint-disable import/no-relative-parent-imports */
import styles from "./user-balance.module.scss";

// eslint-disable-next-line import/no-restricted-paths
import { useAppSelector } from "@/shared/hook/redux/redux-hooks";

export const UserBalance = () => {
  const balance = useAppSelector((state) => state.auth.user?.balance);

  return (
    <div className={styles.userAmountContainer}>
      <span data-balance className={styles.userCurrency}>
        $
      </span>
      <span data-balance className={styles.userBalance}>
        {balance ? balance.toFixed(2) : 0}
      </span>
    </div>
  );
};
