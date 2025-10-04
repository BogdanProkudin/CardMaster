import styles from "./sign-in.module.scss";

import { SignInForm } from "./components/form/form";

export const SignIn = () => {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.left}>
        <div className={styles.textContainer}>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subTitle}>
            Log in to continue your game, stack your chips, and chase the win.
          </p>
        </div>
        <SignInForm />
      </div>
      <div className={styles.right}>
        <div className={styles.backgroundImage} />
      </div>
    </div>
  );
};
