"use client";
import styles from "./user-name.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports, import/no-restricted-paths
import { useAppSelector } from "@/shared/hook/redux/redux-hooks";

export const UserName = () => {
  const userName = useAppSelector((state) => state.auth.user?.name);

  return (
    <span className={styles.userName}>{userName ? userName : "Unknown"}</span>
  );
};
