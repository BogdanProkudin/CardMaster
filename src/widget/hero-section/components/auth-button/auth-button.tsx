"use client";
import Link from "next/link";

import styles from "./auth-button.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { useAppSelector } from "@/shared/hook/redux/redux-hooks";

export const AuthButton = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className={styles.buttonContainer}>
      {!user && (
        <Link href={"/sign-up"} className={styles.createAccountButton}>
          Create an Account
        </Link>
      )}
    </div>
  );
};
